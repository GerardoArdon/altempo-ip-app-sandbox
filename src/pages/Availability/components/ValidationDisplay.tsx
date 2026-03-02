import React from 'react'
import { useTranslation } from 'react-i18next'
import { useScheduleValidation } from '../hooks/useScheduleValidation'
import { Weekday } from '../store/service.store'

interface ValidationDisplayProps {
  day?: Weekday
  rangeId?: string
  className?: string
  showSummary?: boolean
}

const ValidationDisplay: React.FC<ValidationDisplayProps> = ({ 
  day, 
  rangeId, 
  className = '',
  showSummary = false
}) => {
  const { t } = useTranslation('availability')
  const { 
    getErrorsForDay, 
    getErrorsForRange, 
    getValidationSummary,
    weeklyHours,
    activeDaysCount
  } = useScheduleValidation()
  
  let errors = []
  
  if (day && rangeId) {
    // Show errors for specific range
    errors = getErrorsForRange(day, rangeId)
  } else if (day) {
    // Show errors for specific day
    errors = getErrorsForDay(day)
  } else {
    // Show summary of all errors
    const summary = getValidationSummary()
    
    if (showSummary) {
      return (
        <div className={`bg-blue-50 border border-blue-200 rounded-lg p-4 ${className}`}>
          <div className="flex items-start">
            <div className="flex-shrink-0">
              <svg className="h-5 w-5 text-blue-400 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div className="ml-3">
              <h3 className="text-sm font-medium text-blue-800">
                {t('validation.summary')}
              </h3>
              <div className="mt-2 text-sm text-blue-700 space-y-1">
                <p>• {activeDaysCount} {t('validation.activeDays')}</p>
                <p>• {weeklyHours} {t('validation.weeklyHours')}</p>
                {summary.isValidSchedule ? (
                  <p className="text-green-700">✓ {t('validation.validSchedule')}</p>
                ) : (
                  <p className="text-red-700">✗ {t('validation.reviewErrors')}</p>
                )}
              </div>
            </div>
          </div>
        </div>
      )
    }
    
    if (summary.hasErrors) {
      return (
        <div className={`bg-red-50 border border-red-200 rounded-lg p-3 ${className}`}>
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <svg className="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
              </svg>
            </div>
            <div className="ml-3">
              <p className="text-sm font-medium text-red-800">
                {t('validation.errorsInSchedule', { count: summary.totalErrors })}
              </p>
            </div>
          </div>
        </div>
      )
    }
    return null
  }
  
  if (errors.length === 0) return null
  
  return (
    <div className={`bg-red-50 border border-red-200 rounded-lg p-3 mt-2 ${className}`}>
      <div className="flex">
        <div className="flex-shrink-0">
          <svg className="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
          </svg>
        </div>
        <div className="ml-3">
          <div className="text-sm text-red-700">
            {errors.map((error, index) => (
              <p key={index} className="mb-1 last:mb-0">
                {error.message}
              </p>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default ValidationDisplay
