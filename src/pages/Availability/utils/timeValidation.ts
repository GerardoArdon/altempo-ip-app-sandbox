import { TimeRange, Period } from '../store/service.store'

export interface ValidationError {
  type: 'overlap' | 'invalid_order' | 'min_duration' | 'invalid_time' | 'max_ranges' | 'max_hours'
  message: string
  rangeId?: string
}

/**
 * Convert time string and period to minutes since midnight
 * @param time - Time in format "8:00", "12:30", etc.
 * @param period - "AM" or "PM"
 * @returns Minutes since midnight (0-1439)
 */
export const timeToMinutes = (time: string, period: Period): number => {
  if (!time || !time.includes(':')) return 0
  
  const [hours, minutes] = time.split(':').map(Number)
  if (isNaN(hours) || isNaN(minutes)) return 0
  
  let totalMinutes = minutes
  let adjustedHours = hours
  
  // Handle 12-hour format conversion
  if (period === 'AM') {
    if (hours === 12) adjustedHours = 0 // 12:00 AM = 00:00
  } else { // PM
    if (hours !== 12) adjustedHours = hours + 12 // Add 12 for PM (except 12 PM)
  }
  
  totalMinutes += adjustedHours * 60
  
  // Ensure within valid range (0-1439 minutes in a day)
  return Math.max(0, Math.min(1439, totalMinutes))
}

/**
 * Convert minutes since midnight back to time string and period
 */
export const minutesToTime = (minutes: number): { time: string, period: Period } => {
  const hours = Math.floor(minutes / 60)
  const mins = minutes % 60
  
  let displayHour = hours
  let period: Period = 'AM'
  
  if (hours === 0) {
    displayHour = 12 // 00:00 = 12:00 AM
  } else if (hours === 12) {
    displayHour = 12 // 12:00 = 12:00 PM
    period = 'PM'
  } else if (hours > 12) {
    displayHour = hours - 12 // 13:00 = 1:00 PM
    period = 'PM'
  }
  
  return {
    time: `${displayHour}:${mins.toString().padStart(2, '0')}`,
    period
  }
}

/**
 * Round time to nearest 15-minute interval
 */
export const roundToQuarterHour = (minutes: number): number => {
  return Math.round(minutes / 15) * 15
}

/**
 * Check if a time range is valid (start < end, minimum duration)
 */
export const isValidTimeRange = (range: TimeRange): ValidationError[] => {
  const errors: ValidationError[] = []
  
  // Check if times are provided
  if (!range.from || !range.to) {
    errors.push({
      type: 'invalid_time',
      message: 'Debe especificar tanto la hora de inicio como la hora de fin',
      rangeId: range.id
    })
    return errors
  }
  
  const startMinutes = timeToMinutes(range.from, range.fromPeriod)
  const endMinutes = timeToMinutes(range.to, range.toPeriod)
  
  // Rule: Start time must be earlier than end time
  if (startMinutes >= endMinutes) {
    errors.push({
      type: 'invalid_order',
      message: 'La hora de inicio debe ser anterior a la hora de fin',
      rangeId: range.id
    })
  }
  
  // Rule: Minimum 1 hour duration (60 minutes)
  const durationMinutes = endMinutes - startMinutes
  if (durationMinutes < 60 && durationMinutes > 0) {
    errors.push({
      type: 'min_duration',
      message: 'La duración mínima debe ser de 1 hora',
      rangeId: range.id
    })
  }
  
  return errors
}

/**
 * Check for overlapping time ranges
 */
export const checkForOverlaps = (ranges: TimeRange[]): ValidationError[] => {
  const errors: ValidationError[] = []
  const validRanges = ranges.filter(range => range.from && range.to)
  
  for (let i = 0; i < validRanges.length; i++) {
    for (let j = i + 1; j < validRanges.length; j++) {
      const range1 = validRanges[i]
      const range2 = validRanges[j]
      
      const start1 = timeToMinutes(range1.from, range1.fromPeriod)
      const end1 = timeToMinutes(range1.to, range1.toPeriod)
      const start2 = timeToMinutes(range2.from, range2.fromPeriod)
      const end2 = timeToMinutes(range2.to, range2.toPeriod)
      
      // Check for overlap: ranges overlap if start1 < end2 AND start2 < end1
      const hasOverlap = start1 < end2 && start2 < end1
      
      if (hasOverlap) {
        errors.push({
          type: 'overlap',
          message: `El horario ${range1.from} ${range1.fromPeriod} - ${range1.to} ${range1.toPeriod} se superpone con ${range2.from} ${range2.fromPeriod} - ${range2.to} ${range2.toPeriod}`,
          rangeId: range1.id
        })
      }
    }
  }
  
  return errors
}

/**
 * Validate all ranges for a day
 */
export const validateDaySchedule = (ranges: TimeRange[]): ValidationError[] => {
  const errors: ValidationError[] = []
  
  // Individual range validation
  ranges.forEach(range => {
    errors.push(...isValidTimeRange(range))
  })
  
  // Overlap validation
  errors.push(...checkForOverlaps(ranges))
  
  // Maximum ranges per day (prevent fragmentation)
  if (ranges.length > 4) {
    errors.push({
      type: 'max_ranges',
      message: 'Máximo 4 horarios por día para mantener la claridad'
    })
  }
  
  // Calculate total hours for the day
  const totalMinutes = ranges.reduce((total, range) => {
    if (!range.from || !range.to) return total
    const start = timeToMinutes(range.from, range.fromPeriod)
    const end = timeToMinutes(range.to, range.toPeriod)
    return total + (end - start)
  }, 0)
  
  // Maximum 16 hours per day
  if (totalMinutes > 16 * 60) {
    errors.push({
      type: 'max_hours',
      message: 'Máximo 16 horas de disponibilidad por día'
    })
  }
  
  return errors
}

/**
 * Get suggested time options (15-minute intervals)
 */
export const getTimeOptions = (): string[] => {
  const times: string[] = []
  
  for (let hour = 1; hour <= 12; hour++) {
    for (let minute = 0; minute < 60; minute += 15) {
      const timeString = `${hour}:${minute.toString().padStart(2, '0')}`
      times.push(timeString)
    }
  }
  
  return times
}

/**
 * Auto-merge adjacent or overlapping ranges
 */
export const mergeAdjacentRanges = (ranges: TimeRange[]): TimeRange[] => {
  if (ranges.length <= 1) return ranges
  
  // Sort ranges by start time
  const sortedRanges = [...ranges].sort((a, b) => {
    const startA = timeToMinutes(a.from, a.fromPeriod)
    const startB = timeToMinutes(b.from, b.fromPeriod)
    return startA - startB
  })
  
  const merged: TimeRange[] = [sortedRanges[0]]
  
  for (let i = 1; i < sortedRanges.length; i++) {
    const current = sortedRanges[i]
    const last = merged[merged.length - 1]
    
    const lastEnd = timeToMinutes(last.to, last.toPeriod)
    const currentStart = timeToMinutes(current.from, current.fromPeriod)
    const currentEnd = timeToMinutes(current.to, current.toPeriod)
    
    // If current range starts at or before last range ends, merge them
    if (currentStart <= lastEnd) {
      // Extend the last range to include current range
      if (currentEnd > lastEnd) {
        const newEnd = minutesToTime(currentEnd)
        last.to = newEnd.time
        last.toPeriod = newEnd.period
      }
    } else {
      merged.push(current)
    }
  }
  
  return merged
}

/**
 * Format duration in minutes to human readable string
 */
export const formatDuration = (minutes: number): string => {
  const hours = Math.floor(minutes / 60)
  const mins = minutes % 60
  
  if (hours === 0) return `${mins} min`
  if (mins === 0) return `${hours}h`
  return `${hours}h ${mins}min`
}

/**
 * Calculate total weekly hours from schedule
 */
export const calculateWeeklyHours = (schedule: Record<string, { active: boolean, ranges: TimeRange[] }>): number => {
  let totalMinutes = 0
  
  Object.values(schedule).forEach(dayData => {
    if (dayData.active) {
      dayData.ranges.forEach(range => {
        if (range.from && range.to) {
          const start = timeToMinutes(range.from, range.fromPeriod)
          const end = timeToMinutes(range.to, range.toPeriod)
          totalMinutes += (end - start)
        }
      })
    }
  })
  
  return Math.round(totalMinutes / 60 * 10) / 10 // Round to 1 decimal place
}
