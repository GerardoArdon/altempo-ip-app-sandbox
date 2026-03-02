// API Types for Availability
export interface TimeScheduleEntry {
  day: string // 'monday', 'tuesday', etc.
  start_time: string // 'HH:MM:SS'
  end_time: string // 'HH:MM:SS'
}

export interface DayScheduleEntry {
  date: string // 'YYYY-MM-DD'
  modality: 'on_site' | 'virtual'
}

// Request payload for PATCH
export interface AvailabilityUpdateRequest {
  time_schedule_data: TimeScheduleEntry[]
  day_schedule_data: DayScheduleEntry[]
}

// Response payload for GET
export interface AvailabilityResponse {
  id: number
  time_schedule: TimeScheduleEntry[]
  day_schedule: DayScheduleEntry[]
}

// Frontend types for working with the data
export interface TimeRange {
  id: string
  startTime: string
  endTime: string
}

export interface DayScheduleState {
  active: boolean
  ranges: TimeRange[]
}

export interface WeekScheduleState {
  Monday: DayScheduleState
  Tuesday: DayScheduleState
  Wednesday: DayScheduleState
  Thursday: DayScheduleState
  Friday: DayScheduleState
  Saturday: DayScheduleState
  Sunday: DayScheduleState
}
