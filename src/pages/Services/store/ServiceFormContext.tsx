import React, { createContext, useContext, useReducer, useCallback } from 'react'
import { ServiceFormData, ServiceFormContextType, ServiceTemplate, ServiceValidation } from '../types/serviceForm.types'
import { defaultAvailability } from '../data/serviceTemplates'

// Simple ID generator
const generateId = () => `service_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`

// Action types
type ServiceFormAction =
  | { type: 'ADD_SERVICE'; payload: { template?: ServiceTemplate } }
  | { type: 'REMOVE_SERVICE'; payload: { id: string } }
  | { type: 'UPDATE_SERVICE'; payload: { id: string; data: Partial<ServiceFormData> } }
  | { type: 'APPLY_DEFAULTS'; payload: { defaults: Partial<ServiceFormData> } }
  | { type: 'SET_PREVIEW_MODE'; payload: { enabled: boolean } }

// Initial state
interface ServiceFormState {
  services: ServiceFormData[]
  previewMode: boolean
}

const initialState: ServiceFormState = {
  services: [],
  previewMode: false
}

// Reducer
function serviceFormReducer(state: ServiceFormState, action: ServiceFormAction): ServiceFormState {
  switch (action.type) {
    case 'ADD_SERVICE': {
      const { template } = action.payload
      const newService: ServiceFormData = {
        id: generateId(),
        type: template?.type || 'teaching',
        title: template?.defaultData.title || '',
        description: template?.defaultData.description || '',
        price: template?.defaultData.price || 0,
        currency: template?.defaultData.currency || 'USD',
        availability: template?.defaultData.availability || defaultAvailability,
        isCompleted: false,
        ...template?.defaultData
      }
      
      return {
        ...state,
        services: [...state.services, newService]
      }
    }

    case 'REMOVE_SERVICE': {
      return {
        ...state,
        services: state.services.filter(service => service.id !== action.payload.id)
      }
    }

    case 'UPDATE_SERVICE': {
      const { id, data } = action.payload
      return {
        ...state,
        services: state.services.map(service =>
          service.id === id 
            ? { ...service, ...data, isCompleted: validateServiceData({ ...service, ...data }).isValid }
            : service
        )
      }
    }

    case 'APPLY_DEFAULTS': {
      const { defaults } = action.payload
      return {
        ...state,
        services: state.services.map(service => ({
          ...service,
          ...defaults,
          // Don't override specific fields like title, type, etc.
          id: service.id,
          type: service.type,
          title: service.title,
          description: service.description
        }))
      }
    }

    case 'SET_PREVIEW_MODE': {
      return {
        ...state,
        previewMode: action.payload.enabled
      }
    }

    default:
      return state
  }
}

// Validation function
function validateServiceData(service: ServiceFormData): ServiceValidation {
  const errors: Record<string, string> = {}
  const warnings: Record<string, string> = {}

  // Common validation
  if (!service.title.trim()) {
    errors.title = 'Service title is required'
  }
  if (!service.description.trim()) {
    errors.description = 'Service description is required'
  }
  if (service.price <= 0) {
    errors.price = 'Price must be greater than 0'
  }

  // Service-specific validation
  switch (service.type) {
    case 'teaching':
      if (!service.teaching?.instrument) {
        errors['teaching.instrument'] = 'Instrument is required for teaching services'
      }
      if (!service.teaching?.skillLevel?.length) {
        errors['teaching.skillLevel'] = 'At least one skill level must be selected'
      }
      if (!service.teaching?.mode?.length) {
        errors['teaching.mode'] = 'Teaching mode is required'
      }
      break

    case 'recording':
      if (!service.recording?.studioLocation) {
        errors['recording.studioLocation'] = 'Studio location is required'
      }
      if (service.recording?.hourlyRate && service.recording.hourlyRate <= 0) {
        errors['recording.hourlyRate'] = 'Hourly rate must be greater than 0'
      }
      break

    case 'performance':
      if (!service.performance?.genres?.length) {
        errors['performance.genres'] = 'At least one genre must be selected'
      }
      if (!service.performance?.duration || service.performance.duration <= 0) {
        errors['performance.duration'] = 'Performance duration is required'
      }
      break
  }

  // Warnings
  if (service.price < 10) {
    warnings.price = 'Consider if your price reflects the value of your service'
  }
  if (service.description.length < 50) {
    warnings.description = 'A more detailed description can help attract clients'
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
    warnings
  }
}

// Context
const ServiceFormContext = createContext<ServiceFormContextType | null>(null)

// Provider component
export const ServiceFormProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(serviceFormReducer, initialState)

  const addService = useCallback((template?: ServiceTemplate) => {
    dispatch({ type: 'ADD_SERVICE', payload: { template } })
  }, [])

  const removeService = useCallback((id: string) => {
    dispatch({ type: 'REMOVE_SERVICE', payload: { id } })
  }, [])

  const updateService = useCallback((id: string, data: Partial<ServiceFormData>) => {
    dispatch({ type: 'UPDATE_SERVICE', payload: { id, data } })
  }, [])

  const validateService = useCallback((id: string): ServiceValidation => {
    const service = state.services.find(s => s.id === id)
    if (!service) {
      return { isValid: false, errors: { service: 'Service not found' }, warnings: {} }
    }
    return validateServiceData(service)
  }, [state.services])

  const applyDefaults = useCallback((defaults: Partial<ServiceFormData>) => {
    dispatch({ type: 'APPLY_DEFAULTS', payload: { defaults } })
  }, [])

  const setPreviewMode = useCallback((enabled: boolean) => {
    dispatch({ type: 'SET_PREVIEW_MODE', payload: { enabled } })
  }, [])

  const contextValue: ServiceFormContextType = {
    services: state.services,
    addService,
    removeService,
    updateService,
    validateService,
    applyDefaults,
    previewMode: state.previewMode,
    setPreviewMode
  }

  return (
    <ServiceFormContext.Provider value={contextValue}>
      {children}
    </ServiceFormContext.Provider>
  )
}

// Hook for using the context
export const useServiceForm = (): ServiceFormContextType => {
  const context = useContext(ServiceFormContext)
  if (!context) {
    throw new Error('useServiceForm must be used within a ServiceFormProvider')
  }
  return context
}

export default ServiceFormContext
