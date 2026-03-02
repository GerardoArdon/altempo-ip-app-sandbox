import { create } from 'zustand'
import { initialSchedule } from '../data/data'
import { mergeAdjacentRanges, getTimeOptions, timeToMinutes } from '../utils/timeValidation'
import { AvailabilityService } from '@/services/availabilityService'
import { 
  AvailabilityResponse, 
  AvailabilityUpdateRequest,
  TimeScheduleEntry,
  DayScheduleEntry 
} from '@/types/availability.model'

export type Weekday =
  | 'Monday'
  | 'Tuesday'  
  | 'Wednesday'
  | 'Thursday'
  | 'Friday'
  | 'Saturday'
  | 'Sunday'

export type Period = 'AM' | 'PM'

export interface TimeRange {
  id: string
  from: string
  fromPeriod: Period
  to: string
  toPeriod: Period
}

export interface DayScheduleData {
  active: boolean
  ranges: TimeRange[]
}

export type Schedule = Record<Weekday, DayScheduleData>

interface ScheduleStore {
  schedule: Schedule
  loading: boolean
  error: string | null
  dayScheduleData: DayScheduleEntry[]
  loadedProjectId: string | null // Track which project was loaded
  
  // API operations
  loadAvailability: (projectId: string) => Promise<void>
  saveAvailability: (projectId: string, dayScheduleData: DayScheduleEntry[]) => Promise<void>
  
  // Basic operations
  toggleDay: (day: Weekday) => void
  addRange: (day: Weekday) => void
  updateRange: (day: Weekday, id: string, data: Partial<TimeRange>) => void
  removeRange: (day: Weekday, id: string) => void
  
  // Smart operations
  copyDaySchedule: (fromDay: Weekday, toDays: Weekday[]) => void
  autoMergeRanges: (day: Weekday) => void
  clearDay: (day: Weekday) => void
  setQuickSchedule: (day: Weekday, type: 'morning' | 'afternoon' | 'full-day' | 'evening') => void
  
  // Data conversion helpers
  convertToApiFormat: () => AvailabilityUpdateRequest
  convertFromApiFormat: (data: AvailabilityResponse) => void
  
  // Utility
  getTimeOptions: () => string[]
  resetSchedule: () => void // Add reset function
}

export const useScheduleStore = create<ScheduleStore>((set, get) => ({
  schedule: initialSchedule,
  loading: false,
  error: null,
  dayScheduleData: [],
  loadedProjectId: null,

  // API operations
  loadAvailability: async (projectId: string) => {
    const currentState = get()
    
    // Prevent duplicate calls for the same project
    if (currentState.loading && currentState.loadedProjectId === projectId) {
      
      return
    }
    
    // If we're already loaded with this project's data, skip
    if (currentState.loadedProjectId === projectId && !currentState.loading) {
      
      return
    }
    
    
    set({ loading: true, error: null, loadedProjectId: projectId })
    
    try {
      const response = await AvailabilityService.getAvailability(projectId)
      
      
      
      
      // Handle 404 case - no availability record exists yet
      if (response.status === 404) {
        
        // Reset to default schedule and mark as loaded
        get().resetSchedule()
        set({ error: null, loadedProjectId: projectId })
      } else if (response.data) {
        
        // Reset schedule before loading new data
        get().resetSchedule()
        get().convertFromApiFormat(response.data)
      } else {
        
        set({ error: response.message || 'Failed to load availability' })
      }
    } catch (error: any) {
      // Handle 404 errors gracefully - this means no availability record exists yet
      if (error?.response?.status === 404 || error?.status === 404) {
        
        // Reset to default schedule and mark as loaded
        get().resetSchedule()
        set({ error: null, loadedProjectId: projectId })
      } else {
        set({ error: 'Failed to load availability', loadedProjectId: null })
        console.error('Error loading availability:', error)
      }
    } finally {
      set({ loading: false })
    }
  },

  saveAvailability: async (projectId: string, dayScheduleData: DayScheduleEntry[]) => {
    set({ loading: true, error: null })
    try {
      const payload = get().convertToApiFormat()
      payload.day_schedule_data = dayScheduleData // Use the calendar data
      
      const response = await AvailabilityService.updateAvailability(projectId, payload)
      if (!response.data) {
        set({ error: response.message || 'Failed to save availability' })
      }
    } catch (error) {
      set({ error: 'Failed to save availability' })
      console.error('Error saving availability:', error)
    } finally {
      set({ loading: false })
    }
  },

  // Data conversion helpers
  convertToApiFormat: (): AvailabilityUpdateRequest => {
    const state = get()
    const timeScheduleData: TimeScheduleEntry[] = []
    
    Object.entries(state.schedule).forEach(([day, dayData]) => {
      if (dayData.active && dayData.ranges.length > 0) {
        dayData.ranges.forEach(range => {
          // Convert 12-hour format to 24-hour format
          const startTime = convertTo24Hour(range.from, range.fromPeriod)
          const endTime = convertTo24Hour(range.to, range.toPeriod)
          
          timeScheduleData.push({
            day: AvailabilityService.mapDayToApiFormat(day),
            start_time: AvailabilityService.formatTimeForApi(startTime),
            end_time: AvailabilityService.formatTimeForApi(endTime)
          })
        })
      }
    })
    
    return {
      time_schedule_data: timeScheduleData,
      day_schedule_data: [] // This will be filled by the calendar component
    }
  },

  convertFromApiFormat: (data: AvailabilityResponse) => {
    const newSchedule: Schedule = { ...initialSchedule }
    
    // Convert time schedule data
    data.time_schedule.forEach(entry => {
      const day = AvailabilityService.mapDayFromApiFormat(entry.day) as Weekday
      
      // Validate that the mapped day exists in the schedule
      if (!newSchedule[day]) {
        console.warn(`Invalid day received from API: "${entry.day}" mapped to "${day}"`)
        return // Skip this entry
      }
      
      const startTime = AvailabilityService.formatTimeFromApi(entry.start_time)
      const endTime = AvailabilityService.formatTimeFromApi(entry.end_time)
      
      const { time: fromTime, period: fromPeriod } = convertFrom24Hour(startTime)
      const { time: toTime, period: toPeriod } = convertFrom24Hour(endTime)
      
      if (!newSchedule[day].active) {
        newSchedule[day].active = true
        newSchedule[day].ranges = []
      }
      
      newSchedule[day].ranges.push({
        id: crypto.randomUUID(),
        from: fromTime,
        fromPeriod: fromPeriod,
        to: toTime,
        toPeriod: toPeriod
      })
    })
    
    // Store the day schedule data for the calendar
    set({ 
      schedule: newSchedule, 
      dayScheduleData: data.day_schedule || []
    })
  },

  toggleDay: (day) =>
    set((state) => ({
      schedule: {
        ...state.schedule,
        [day]: {
          ...state.schedule[day],
          active: !state.schedule[day].active
        }
      }
    })),

  addRange: (day) =>
    set((state) => {
      // Smart default times based on existing ranges
      const existingRanges = state.schedule[day].ranges
      let defaultFrom = '9:00'
      let defaultFromPeriod: Period = 'AM'
      let defaultTo = '5:00'
      let defaultToPeriod: Period = 'PM'
      
      // If there are existing ranges, suggest a time after the last one
      if (existingRanges.length > 0) {
        // Find the latest end time and suggest next available slot
        const latestRange = existingRanges.reduce((latest, current) => {
          const currentEnd = timeToMinutes(current.to, current.toPeriod)
          const latestEnd = timeToMinutes(latest.to, latest.toPeriod)
          return currentEnd > latestEnd ? current : latest
        })
        
        const latestEndMinutes = timeToMinutes(latestRange.to, latestRange.toPeriod)
        const suggestedStart = latestEndMinutes + 60 // Add 1 hour gap
        
        if (suggestedStart < 1440) { // Still within the day
          const startTime = Math.floor(suggestedStart / 60)
          const suggestedEnd = Math.min(suggestedStart + 240, 1440) // 4 hours later or end of day
          const endTime = Math.floor(suggestedEnd / 60)
          
          if (startTime <= 12) {
            defaultFrom = `${startTime}:00`
            defaultFromPeriod = 'AM'
          } else {
            defaultFrom = `${startTime - 12}:00`
            defaultFromPeriod = 'PM'
          }
          
          if (endTime <= 12) {
            defaultTo = `${endTime}:00`
            defaultToPeriod = endTime === 12 ? 'PM' : 'AM'
          } else {
            defaultTo = `${endTime - 12}:00`
            defaultToPeriod = 'PM'
          }
        } else {
          // Default to evening if no space
          defaultFrom = '6:00'
          defaultFromPeriod = 'PM'
          defaultTo = '9:00'
          defaultToPeriod = 'PM'
        }
      }
      
      return {
        schedule: {
          ...state.schedule,
          [day]: {
            ...state.schedule[day],
            ranges: [
              ...existingRanges,
              {
                id: crypto.randomUUID(),
                from: defaultFrom,
                fromPeriod: defaultFromPeriod,
                to: defaultTo,
                toPeriod: defaultToPeriod
              }
            ]
          }
        }
      }
    }),

  updateRange: (day, id, data) =>
    set((state) => ({
      schedule: {
        ...state.schedule,
        [day]: {
          ...state.schedule[day],
          ranges: state.schedule[day].ranges.map((r) =>
            r.id === id ? { ...r, ...data } : r
          )
        }
      }
    })),

  removeRange: (day, id) =>
    set((state) => ({
      schedule: {
        ...state.schedule,
        [day]: {
          ...state.schedule[day],
          ranges: state.schedule[day].ranges.filter((r) => r.id !== id)
        }
      }
    })),

  copyDaySchedule: (fromDay, toDays) =>
    set((state) => {
      const sourceSchedule = state.schedule[fromDay]
      const newSchedule = { ...state.schedule }
      
      toDays.forEach(toDay => {
        newSchedule[toDay] = {
          active: sourceSchedule.active,
          ranges: sourceSchedule.ranges.map(range => ({
            ...range,
            id: crypto.randomUUID() // Generate new IDs
          }))
        }
      })
      
      return { schedule: newSchedule }
    }),

  autoMergeRanges: (day) =>
    set((state) => {
      const dayData = state.schedule[day]
      const mergedRanges = mergeAdjacentRanges(dayData.ranges)
      
      return {
        schedule: {
          ...state.schedule,
          [day]: {
            ...dayData,
            ranges: mergedRanges
          }
        }
      }
    }),

  clearDay: (day) =>
    set((state) => ({
      schedule: {
        ...state.schedule,
        [day]: {
          ...state.schedule[day],
          ranges: []
        }
      }
    })),

  setQuickSchedule: (day, type) =>
    set((state) => {
      let ranges: TimeRange[] = []
      
      switch (type) {
        case 'morning':
          ranges = [{
            id: crypto.randomUUID(),
            from: '8:00',
            fromPeriod: 'AM',
            to: '12:00',
            toPeriod: 'PM'
          }]
          break
        case 'afternoon':
          ranges = [{
            id: crypto.randomUUID(),
            from: '1:00',
            fromPeriod: 'PM',
            to: '5:00',
            toPeriod: 'PM'
          }]
          break
        case 'evening':
          ranges = [{
            id: crypto.randomUUID(),
            from: '6:00',
            fromPeriod: 'PM',
            to: '10:00',
            toPeriod: 'PM'
          }]
          break
        case 'full-day':
          ranges = [{
            id: crypto.randomUUID(),
            from: '9:00',
            fromPeriod: 'AM',
            to: '6:00',
            toPeriod: 'PM'
          }]
          break
      }
      
      return {
        schedule: {
          ...state.schedule,
          [day]: {
            active: true,
            ranges
          }
        }
      }
    }),

  getTimeOptions: () => getTimeOptions(),

  resetSchedule: () => {
    set({ 
      schedule: { ...initialSchedule },
      dayScheduleData: [],
      error: null
    })
  }
}))

// Helper functions for time conversion
function convertTo24Hour(time: string, period: Period): string {
  const [hours, minutes] = time.split(':').map(Number)
  let hour24 = hours
  
  if (period === 'PM' && hours !== 12) {
    hour24 += 12
  } else if (period === 'AM' && hours === 12) {
    hour24 = 0
  }
  
  return `${hour24.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}`
}

function convertFrom24Hour(time24: string): { time: string, period: Period } {
  const [hours, minutes] = time24.split(':').map(Number)
  let period: Period = hours >= 12 ? 'PM' : 'AM'
  let displayHours = hours
  
  if (hours === 0) {
    displayHours = 12
  } else if (hours > 12) {
    displayHours = hours - 12
  }
  
  return {
    time: `${displayHours}:${minutes.toString().padStart(2, '0')}`,
    period
  }
}
