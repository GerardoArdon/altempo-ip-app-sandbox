import { create } from 'zustand'
import { api } from '@/services/apiService'
import { useAuthStore } from '@/store/authStore'

// Actual API response structure (matches your JSON)
export interface ApiServiceResponse {
  id: number
  music_project: number
  title: string
  description: string
  is_active: boolean
  category: {
    id: number
    name: string
    display_name: string
  }
  item: {
    id: number
    name: string
    display_name: string
  }
  specific_service: {
    id: number
    name: string
    display_name: string
  }
  extra_fields: Record<string, any>
  pricing_intervals: any[]
  created_at: string
  updated_at: string
}

// Backend service response structure (keeping for backwards compatibility)
export interface BackendService {
  id: number
  user_id: number
  music_project_id: number
  title: string
  description: string
  status: 'draft' | 'active' | 'paused' | 'archived'
  category_id: string
  service_item_id: string
  service_item_name: string
  sub_service_id: string
  sub_service_name: string
  base_price: number
  currency: string
  pricing_intervals: BackendPricingInterval[]
  attributes: Record<string, BackendAttribute>
  selected_instruments: any[]
  selected_instrument_set_id: number | null
  created_at: string
  updated_at: string
}

export interface BackendPricingInterval {
  duration: number
  unit: 'hours' | 'minutes'
  price: number
  is_base: boolean
}

export interface BackendAttribute {
  type: 'text' | 'textarea' | 'number' | 'boolean' | 'select' | 'multiselect'
  field_name: string
  value?: any
  values?: string[]
  label?: string
  labels?: string[]
  required: boolean
}

// Create service payload (request body structure)
export interface CreateServicePayload {
  title: string
  description: string
  status: 'draft' | 'active'
  category_id: string | number  // number for POST (create), string for PATCH (update)
  service_item_id: string
  service_item_name: string
  sub_service_id: string
  sub_service_name: string
  base_price: number
  currency: string
  pricing_intervals: BackendPricingInterval[]
  attributes: Record<string, BackendAttribute>
  selected_instruments: any[]
  selected_instrument_set_id: number | null
  is_active?: boolean // Optional for toggling active status
}

// Internal payload with user and project IDs (what actually gets sent to backend)
interface ServiceState {
  // State - using the actual API response format
  services: ApiServiceResponse[]
  currentPage: number
  isLoading: boolean
  error: string | null
  
  // Actions
  setPage: (page: number) => void
  fetchServices: (projectId: number) => Promise<void>
  fetchService: (projectId: number, serviceId: number) => Promise<ApiServiceResponse>
  createService: (serviceData: CreateServicePayload) => Promise<BackendService>
  updateService: (serviceId: number, serviceData: Partial<CreateServicePayload>) => Promise<BackendService>
  deleteService: (serviceId: number) => Promise<void>
  clearError: () => void
}

// Helper function to map category slug to API name (for PATCH requests)
const getCategoryIdFromSlug = (categorySlug: string): string => {
  const categoryMap: Record<string, string> = {
    'aprendizaje': 'MUSIC_LEARNING',
    'marketing-musical': 'MUSIC_MARKETING',
    'eventos-ambientacion': 'MUSIC_SETTING',
    'musicoterapia': 'MUSIC_THERAPY'
  }
  return categoryMap[categorySlug] || 'MUSIC_LEARNING'
}

// Helper function to map category slug to numeric ID (for POST requests)
const getCategoryNumericIdFromSlug = (categorySlug: string): number => {
  const categoryMap: Record<string, number> = {
    'aprendizaje': 1,           // MUSIC_LEARNING
    'marketing-musical': 2,     // MUSIC_MARKETING
    'eventos-ambientacion': 3,  // MUSIC_SETTING
    'musicoterapia': 4          // MUSIC_THERAPY
  }
  return categoryMap[categorySlug] || 1
}

export const useServiceStore = create<ServiceState>((set) => ({
  // Initial state
  services: [],
  currentPage: 1,
  isLoading: false,
  error: null,
  
  // Actions
  setPage: (page) => set({ currentPage: page }),
  
  clearError: () => set({ error: null }),
  
  fetchServices: async (projectId: number) => {
    set({ isLoading: true, error: null })
    
    try {
      const response = await api.get<ApiServiceResponse[]>(`/musician/projects/${projectId}/services`)
      
      if (response.status === 200 && response.data) {
        set({ services: response.data, isLoading: false })
      } else {
        throw new Error(response.message || 'Failed to fetch services')
      }
    } catch (error) {
      console.error('Error fetching services:', error)
      set({ 
        error: error instanceof Error ? error.message : 'Failed to fetch services',
        isLoading: false 
      })
    }
  },
  
  fetchService: async (projectId: number, serviceId: number) => {
    set({ isLoading: true, error: null })
    
    try {
      const response = await api.get<ApiServiceResponse>(`/musician/projects/${projectId}/services/${serviceId}/`)
      
      if (response.status === 200 && response.data) {
        set({ isLoading: false })
        return response.data
      } else {
        throw new Error(response.message || 'Failed to fetch service')
      }
    } catch (error) {
      console.error('Error fetching service:', error)
      set({ 
        error: error instanceof Error ? error.message : 'Failed to fetch service',
        isLoading: false 
      })
      throw error
    }
  },
  
  createService: async (serviceData: CreateServicePayload) => {
    const { user, musicProjectId } = useAuthStore.getState()
    
    if (!user?.id || !musicProjectId) {
      throw new Error('User ID or Music Project ID not found')
    }
    
    set({ isLoading: true, error: null })
    
    try {
      // Create payload with only the fields we want to send
      const payload: CreateServicePayload = {
        category_id: serviceData.category_id,
        title: serviceData.title,
        description: serviceData.description,
        status: serviceData.status,
        service_item_id: serviceData.service_item_id,
        service_item_name: serviceData.service_item_name,
        sub_service_id: serviceData.sub_service_id,
        sub_service_name: serviceData.sub_service_name,
        base_price: serviceData.base_price,
        currency: serviceData.currency,
        pricing_intervals: serviceData.pricing_intervals,
        attributes: serviceData.attributes,
        selected_instruments: serviceData.selected_instruments,
        selected_instrument_set_id: serviceData.selected_instrument_set_id
      }
      
      
      const response = await api.post<BackendService>(`/musician/projects/${musicProjectId}/services/`, payload)
      
      if (response.status === 200 || response.status === 201) {
        if (response.data) {
          // Refresh the services list instead of trying to add to state
          if (musicProjectId) {
            const store = useServiceStore.getState()
            await store.fetchServices(musicProjectId)
          }
          return response.data
        } else {
          throw new Error('No data returned from create service')
        }
      } else {
        throw new Error(response.message || 'Failed to create service')
      }
    } catch (error) {
      console.error('Error creating service:', error)
      set({ 
        error: error instanceof Error ? error.message : 'Failed to create service',
        isLoading: false 
      })
      throw error
    }
  },
  
  updateService: async (serviceId: number, serviceData) => {
    const { musicProjectId } = useAuthStore.getState()
    
    if (!musicProjectId) {
      throw new Error('Music Project ID not found')
    }
    
    set({ isLoading: true, error: null })
    
    try {
      const response = await api.patch<BackendService>(
        `/api/musician/projects/${musicProjectId}/services/${serviceId}/`, 
        serviceData
      )
      
      if (response.status === 200 && response.data) {
        // Refresh the services list instead of trying to update state directly
        const { musicProjectId } = useAuthStore.getState()
        if (musicProjectId) {
          const store = useServiceStore.getState()
          await store.fetchServices(musicProjectId)
        }
        return response.data
      } else {
        throw new Error(response.message || 'Failed to update service')
      }
    } catch (error) {
      console.error('Error updating service:', error)
      set({ 
        error: error instanceof Error ? error.message : 'Failed to update service',
        isLoading: false 
      })
      throw error
    }
  },
  
  deleteService: async (serviceId: number) => {
    const { musicProjectId } = useAuthStore.getState()
    
    if (!musicProjectId) {
      throw new Error('Music Project ID not found')
    }
    
    set({ isLoading: true, error: null })
    
    try {
      const response = await api.delete(`/api/musician/projects/${musicProjectId}/services/${serviceId}/`)
      
      if (response.status === 200 || response.status === 204) {
        // Remove the service from the state
        set(state => ({
          services: state.services.filter(service => service.id !== serviceId),
          isLoading: false
        }))
      } else {
        throw new Error(response.message || 'Failed to delete service')
      }
    } catch (error) {
      console.error('Error deleting service:', error)
      set({ 
        error: error instanceof Error ? error.message : 'Failed to delete service',
        isLoading: false 
      })
      throw error
    }
  }
}))

// Export helper functions for external use
export { getCategoryIdFromSlug, getCategoryNumericIdFromSlug }
