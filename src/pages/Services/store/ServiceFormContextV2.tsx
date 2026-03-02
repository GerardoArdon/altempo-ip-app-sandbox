import React, { createContext, useContext, useReducer, useCallback } from 'react'
import { 
  ServiceFormData, 
  ServiceFormContextType, 
  ServiceTemplate, 
  ServiceValidation,
  ServiceCategory 
} from '../types/serviceTaxonomy.types'
import { validateServiceForm, applyDefaultsToService } from '../utils/serviceValidation'
import serviceTaxonomy, { getTaxonomyHelpers } from '../data/serviceTaxonomy'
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
  taxonomy: ServiceCategory[]
}

const initialState: ServiceFormState = {
  services: [],
  previewMode: false,
  taxonomy: serviceTaxonomy
}

// Reducer
function serviceFormReducer(state: ServiceFormState, action: ServiceFormAction): ServiceFormState {
  switch (action.type) {
    case 'ADD_SERVICE': {
      const { template } = action.payload
      
      let newService: ServiceFormData
      
      if (template) {
        // Create service from template
        newService = {
          id: generateId(),
          categoryId: template.categoryId,
          serviceItemId: template.serviceItemId,
          subServiceId: template.subServiceId,
          title: template.defaultData.title || '',
          description: template.defaultData.description || '',
          price: template.defaultData.price,
          currency: template.defaultData.currency || 'USD',
          attributes: template.defaultData.attributes || {},
          availability: template.defaultData.availability || defaultAvailability,
          isCompleted: false,
          createdAt: new Date().toISOString()
        }
      } else {
        // Create blank service
        newService = {
          id: generateId(),
          categoryId: '',
          serviceItemId: '',
          subServiceId: '',
          title: '',
          description: '',
          price: undefined,
          currency: 'USD',
          attributes: {},
          availability: defaultAvailability,
          isCompleted: false,
          createdAt: new Date().toISOString()
        }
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
            ? { 
                ...service, 
                ...data,
                attributes: data.attributes ? { ...service.attributes, ...data.attributes } : service.attributes,
                updatedAt: new Date().toISOString()
              }
            : service
        )
      }
    }

    case 'APPLY_DEFAULTS': {
      const { defaults } = action.payload
      return {
        ...state,
        services: state.services.map(service => 
          applyDefaultsToService(service, defaults)
        )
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

// Context
const ServiceFormContext = createContext<ServiceFormContextType | undefined>(undefined)

// Provider component
export const ServiceFormProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(serviceFormReducer, initialState)
  const { getCategory, getServiceItem, getSubService, getAttributeSpecs } = getTaxonomyHelpers()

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
      return { isValid: false, errors: { general: 'Servicio no encontrado' }, warnings: {} }
    }
    return validateServiceForm(service)
  }, [state.services])

  const applyDefaults = useCallback((defaults: Partial<ServiceFormData>) => {
    dispatch({ type: 'APPLY_DEFAULTS', payload: { defaults } })
  }, [])

  const setPreviewMode = useCallback((enabled: boolean) => {
    dispatch({ type: 'SET_PREVIEW_MODE', payload: { enabled } })
  }, [])

  const value: ServiceFormContextType = {
    services: state.services,
    taxonomy: state.taxonomy,
    addService,
    removeService,
    updateService,
    validateService,
    applyDefaults,
    previewMode: state.previewMode,
    setPreviewMode,
    getCategory,
    getServiceItem,
    getSubService,
    getAttributeSpecs
  }

  return (
    <ServiceFormContext.Provider value={value}>
      {children}
    </ServiceFormContext.Provider>
  )
}

// Hook to use the context
export const useServiceForm = (): ServiceFormContextType => {
  const context = useContext(ServiceFormContext)
  if (!context) {
    throw new Error('useServiceForm must be used within a ServiceFormProvider')
  }
  return context
}

export default ServiceFormContext
