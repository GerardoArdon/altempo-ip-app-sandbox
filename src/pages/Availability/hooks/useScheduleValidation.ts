import { useMemo } from 'react'
import { useScheduleStore, Weekday } from '../store/service.store'
import { validateDaySchedule, ValidationError, calculateWeeklyHours } from '../utils/timeValidation'

export interface DayValidationResult {
  day: Weekday
  errors: ValidationError[]
  isValid: boolean
}

export const useScheduleValidation = () => {
  const { schedule } = useScheduleStore()
  
  const validationResults = useMemo(() => {
    const results: DayValidationResult[] = []
    
    Object.entries(schedule).forEach(([day, dayData]) => {
      if (dayData.active) {
        const errors = validateDaySchedule(dayData.ranges)
        results.push({
          day: day as Weekday,
          errors,
          isValid: errors.length === 0
        })
      }
    })
    
    return results
  }, [schedule])
  
  const weeklyHours = useMemo(() => calculateWeeklyHours(schedule), [schedule])
  
  const activeDaysCount = useMemo(() => {
    return Object.values(schedule).filter(dayData => dayData.active).length
  }, [schedule])
  
  const hasErrors = validationResults.some(result => !result.isValid)
  const totalErrors = validationResults.reduce((sum, result) => sum + result.errors.length, 0)
  
  const getErrorsForDay = (day: Weekday): ValidationError[] => {
    const result = validationResults.find(r => r.day === day)
    return result?.errors || []
  }
  
  const getErrorsForRange = (day: Weekday, rangeId: string): ValidationError[] => {
    const dayErrors = getErrorsForDay(day)
    return dayErrors.filter(error => error.rangeId === rangeId)
  }
  
  const isDayValid = (day: Weekday): boolean => {
    const result = validationResults.find(r => r.day === day)
    return result?.isValid ?? true
  }
  
  const getValidationSummary = () => ({
    hasErrors,
    totalErrors,
    activeDaysCount,
    weeklyHours,
    isValidSchedule: !hasErrors && activeDaysCount > 0,
    hasMinimumAvailability: true // No minimum hours constraint
  })
  
  return {
    validationResults,
    hasErrors,
    totalErrors,
    weeklyHours,
    activeDaysCount,
    getErrorsForDay,
    getErrorsForRange,
    isDayValid,
    getValidationSummary,
    isValidSchedule: !hasErrors && activeDaysCount > 0
  }
}
