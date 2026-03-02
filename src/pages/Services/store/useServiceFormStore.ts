import { create } from 'zustand'
import { 
  ServiceFormData, 
  ServiceTemplate, 
  ServiceValidation,
  ServiceCategory
} from '../types/serviceTaxonomy.types'
import { validateServiceForm, applyDefaultsToService } from '../utils/serviceValidation'
import serviceTaxonomy, { getTaxonomyHelpers } from '../data/serviceTaxonomy'
import { defaultAvailability } from '../data/serviceTemplates'
import { ApiServiceResponse } from './service.store'

// Simple ID generator
const generateId = () => `service_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`

interface ServiceFormState {
  services: ServiceFormData[]
  previewMode: boolean
  taxonomy: ServiceCategory[]
  editMode: boolean
  editingServiceId: number | null
  
  // Actions
  addService: (template?: ServiceTemplate) => void
  removeService: (id: string) => void
  updateService: (id: string, data: Partial<ServiceFormData>) => void
  validateService: (id: string) => ServiceValidation
  applyDefaults: (defaults: Partial<ServiceFormData>) => void
  setPreviewMode: (enabled: boolean) => void
  recalculateCompletionStatus: () => void
  
  // Edit mode actions
  setEditMode: (enabled: boolean, serviceId?: number) => void
  populateServiceFromApi: (apiService: ApiServiceResponse) => void
  clearServices: () => void
  
  // Taxonomy helpers
  getCategory: (categoryId: string) => ServiceCategory | undefined
  getServiceItem: (categoryId: string, serviceItemId: string) => any
  getSubService: (categoryId: string, serviceItemId: string, subServiceId: string) => any
  getAttributeSpecs: (categoryId: string, serviceItemId: string, subServiceId: string) => any[]
}

export const useServiceFormStore = create<ServiceFormState>((set, get) => {
  // Get taxonomy helpers
  const { getCategory, getServiceItem, getSubService, getAttributeSpecs } = getTaxonomyHelpers()
  
  return {
    services: [],
    previewMode: false,
    taxonomy: serviceTaxonomy,
    editMode: false,
    editingServiceId: null,
    
    addService: (template?: ServiceTemplate) => {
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

      // Calculate initial completion status
      const validation = validateServiceForm(newService)
      newService.isCompleted = validation.isValid

      set(state => ({
        services: [...state.services, newService]
      }))
    },

    removeService: (id: string) => {
      set(state => ({
        services: state.services.filter(service => service.id !== id)
      }))
    },

    updateService: (id: string, data: Partial<ServiceFormData>) => {
      set(state => ({
        services: state.services.map(service => {
          if (service.id !== id) return service
          
          // Create updated service
          const updatedService = { 
            ...service, 
            ...data,
            attributes: data.attributes ? { ...service.attributes, ...data.attributes } : service.attributes,
            updatedAt: new Date().toISOString()
          }
          
          // Recalculate completion status
          const validation = validateServiceForm(updatedService)
          updatedService.isCompleted = validation.isValid
          
          return updatedService
        })
      }))
    },

    validateService: (id: string): ServiceValidation => {
      const service = get().services.find(s => s.id === id)
      if (!service) {
        return { isValid: false, errors: { general: 'Servicio no encontrado' }, warnings: {} }
      }
      return validateServiceForm(service)
    },

    applyDefaults: (defaults: Partial<ServiceFormData>) => {
      set(state => ({
        services: state.services.map(service => 
          applyDefaultsToService(service, defaults)
        )
      }))
    },

    setPreviewMode: (enabled: boolean) => {
      set({ previewMode: enabled })
    },

    recalculateCompletionStatus: () => {
      set(state => ({
        services: state.services.map(service => {
          const validation = validateServiceForm(service)
          return {
            ...service,
            isCompleted: validation.isValid
          }
        })
      }))
    },

    // Edit mode actions
    setEditMode: (enabled: boolean, serviceId?: number) => {
      set({ 
        editMode: enabled, 
        editingServiceId: serviceId || null,
        previewMode: false // Disable preview mode when editing
      })
    },

    populateServiceFromApi: (apiService: ApiServiceResponse) => {
      // Convert numeric IDs to taxonomy string IDs
      const categoryIdMap: Record<number, string> = {
        1: 'aprendizaje',
        2: 'marketing-musical', 
        3: 'eventos-ambientacion',
        4: 'musicoterapia'
      }
      
      const taxonomyCategoryId = categoryIdMap[apiService.category.id] || apiService.category.id.toString()
      
      // The API returns 'name' field which contains the taxonomy ID (e.g., "desarrollo-aprendizaje-instrumentos-canto")
      // Use these directly as they match the taxonomy structure
      const serviceItemId = apiService.item.name
      const subServiceId = apiService.specific_service.name
      
      // Convert API pricing intervals to form format
      const pricingIntervals = apiService.pricing_intervals?.map((interval: any) => ({
        id: `interval_${Date.now()}_${Math.random()}`,
        duration: interval.duration || 0,
        unit: interval.unit || 'hours',
        price: Number(interval.price) || 0,
        isBase: interval.is_base || false
      })) || []
      
      // Extract base price from pricing intervals (the one marked as base or first one)
      const baseInterval = pricingIntervals.find(i => i.isBase) || pricingIntervals[0]
      const basePrice = baseInterval?.price
      
      // Transform extra_fields to simple attribute values
      // API format: { field_id: { type, value/values, label/labels, ... } }
      // Form format: { field_id: value | values[] }
      const transformedAttributes: Record<string, any> = {}
      if (apiService.extra_fields) {
        Object.entries(apiService.extra_fields).forEach(([key, fieldData]: [string, any]) => {
          if (fieldData.type === 'multiselect') {
            // For multiselect, use the values array
            transformedAttributes[key] = fieldData.values || []
          } else if (fieldData.type === 'select') {
            // For select, use the value
            transformedAttributes[key] = fieldData.value || ''
          } else {
            // For other types (text, number, boolean), use value directly
            transformedAttributes[key] = fieldData.value || ''
          }
        })
      }
      
      // Convert API service to form data format
      const serviceFormData: ServiceFormData = {
        id: `edit_${apiService.id}`,
        categoryId: taxonomyCategoryId,
        serviceItemId: serviceItemId,
        subServiceId: subServiceId,
        title: apiService.title,
        description: apiService.description,
        price: basePrice, // Set base price from intervals
        currency: 'USD',
        pricingIntervals: pricingIntervals, // Include all pricing intervals
        attributes: transformedAttributes, // Use transformed attributes
        availability: defaultAvailability, // Default availability
        isCompleted: true, // Existing services are considered complete
        createdAt: apiService.created_at,
        updatedAt: apiService.updated_at
      }

      // Clear existing services and add the one being edited
      set({ services: [serviceFormData] })
      
    },

    clearServices: () => {
      set({ 
        services: [], 
        editMode: false, 
        editingServiceId: null,
        previewMode: false 
      })
    },

    // Taxonomy helpers
    getCategory,
    getServiceItem,
    getSubService,
    getAttributeSpecs
  }
})
