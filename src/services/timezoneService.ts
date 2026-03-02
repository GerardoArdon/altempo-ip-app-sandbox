import { api } from './apiService'
import { TimeZoneResponse } from '@/types/timezone.model'

/**
 * Fetch all available timezones from the API
 */
export const fetchTimeZones = async (): Promise<TimeZoneResponse> => {
  try {
    const response = await api.get<TimeZoneResponse>('/timezones')
    
    if (response.status === 200 && response.data) {
      return response.data
    }
    
    throw new Error('Failed to fetch timezones')
  } catch (error) {
    console.error('Error fetching timezones:', error)
    throw error
  }
}
