import { api } from './apiService'
import { ApiResponse } from '@/types/api.model'
import { 
  AvailabilityUpdateRequest, 
  AvailabilityResponse,
} from '@/types/availability.model'

export class AvailabilityService {
  /**
   * Get availability for a specific project
   */
  static async getAvailability(projectId: string): Promise<ApiResponse<AvailabilityResponse>> {
    return api.get<AvailabilityResponse>(`/musician/projects/${projectId}/availability/`)
  }

  /**
   * Update availability for a specific project
   */
  static async updateAvailability(
    projectId: string, 
    data: AvailabilityUpdateRequest
  ): Promise<ApiResponse<AvailabilityResponse>> {
    return api.patch<AvailabilityResponse>(`/api/musician/projects/${projectId}/availability/`, data)
  }

  /**
   * Helper: Convert frontend day name to API format (lowercase English)
   */
  static mapDayToApiFormat(day: string): string {
    // Backend expects lowercase English day names
    return day.toLowerCase()
  }

  /**
   * Helper: Convert API day name to frontend format
   * Supports both lowercase English and Spanish day names (for backward compatibility)
   */
  static mapDayFromApiFormat(day: string): string {
    // Normalize the string to handle special characters consistently
    const normalizedDay = day.normalize('NFC')
    
    const dayMap: Record<string, string> = {
      // English (lowercase) - PRIMARY FORMAT
      'monday': 'Monday',
      'tuesday': 'Tuesday',
      'wednesday': 'Wednesday', 
      'thursday': 'Thursday',
      'friday': 'Friday',
      'saturday': 'Saturday',
      'sunday': 'Sunday',
      // Spanish (for backward compatibility with old data)
      'Lunes': 'Monday',
      'Martes': 'Tuesday',
      'Miércoles': 'Wednesday',
      'Jueves': 'Thursday',
      'Viernes': 'Friday',
      'Sábado': 'Saturday',
      'Domingo': 'Sunday'
    }
    
    // Try direct lookup
    if (dayMap[normalizedDay]) {
      return dayMap[normalizedDay]
    }
    
    // Try lowercase lookup
    if (dayMap[normalizedDay.toLowerCase()]) {
      return dayMap[normalizedDay.toLowerCase()]
    }
    
    // Fallback: capitalize first letter
    return normalizedDay.charAt(0).toUpperCase() + normalizedDay.slice(1)
  }

  /**
   * Helper: Convert time from HH:MM to HH:MM:SS format
   */
  static formatTimeForApi(time: string): string {
    if (time.includes(':') && time.split(':').length === 2) {
      return `${time}:00`
    }
    return time
  }

  /**
   * Helper: Convert time from API format to HH:MM format
   * Handles both HH:MM:SS format and ISO 8601 datetime format with timezone
   */
  static formatTimeFromApi(time: string): string {
    // Check if it's an ISO 8601 datetime format (e.g., "2025-10-15T19:00:00+03:00")
    if (time.includes('T')) {
      const timePart = time.split('T')[1] // Get the time part after 'T'
      const [hours, minutes] = timePart.split(':')
      return `${hours}:${minutes}`
    }
    
    // Handle HH:MM:SS format
    if (time.includes(':') && time.split(':').length === 3) {
      const [hours, minutes] = time.split(':')
      return `${hours}:${minutes}`
    }
    
    return time
  }
}
