import { ServiceFormData } from '../types/serviceTaxonomy.types'
import { getTaxonomyHelpers } from '../data/serviceTaxonomy'

// Backend service structures (matching the API response format)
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

// Create service payload (user_id and music_project_id removed - derived from URL params)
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
}

// Helper function to map category slug to API name (for PATCH requests)
export const getCategoryIdFromSlug = (categorySlug: string): string => {
  const categoryMap: Record<string, string> = {
    'aprendizaje': 'MUSIC_LEARNING',
    'marketing-musical': 'MUSIC_MARKETING',
    'eventos-ambientacion': 'MUSIC_SETTING',
    'musicoterapia': 'MUSIC_THERAPY'
  }
  return categoryMap[categorySlug] || 'MUSIC_LEARNING'
}

// Helper function to map category slug to numeric ID (for POST requests)
export const getCategoryNumericIdFromSlug = (categorySlug: string): number => {
  const categoryMap: Record<string, number> = {
    'aprendizaje': 1,           // MUSIC_LEARNING
    'marketing-musical': 2,     // MUSIC_MARKETING
    'eventos-ambientacion': 3,  // MUSIC_SETTING
    'musicoterapia': 4          // MUSIC_THERAPY
  }
  return categoryMap[categorySlug] || 1
}

/**
 * Transform ServiceFormData to backend CreateServicePayload format
 * @param serviceData - The service form data
 * @param isUpdate - True for PATCH requests (uses text category_id), false for POST requests (uses numeric category_id)
 */
export const transformServiceForBackend = (serviceData: ServiceFormData, isUpdate: boolean = false): CreateServicePayload => {
  const { getServiceItem, getSubService, getAttributeSpecs } = getTaxonomyHelpers()
  
  // Get taxonomy names for denormalization
  const serviceItem = getServiceItem(serviceData.categoryId || '', serviceData.serviceItemId || '')
  const subService = getSubService(
    serviceData.categoryId || '', 
    serviceData.serviceItemId || '', 
    serviceData.subServiceId || ''
  )
  const attributeSpecs = getAttributeSpecs(
    serviceData.categoryId || '',
    serviceData.serviceItemId || '',
    serviceData.subServiceId || ''
  )
  
  // Transform pricing intervals (remove frontend IDs, let backend handle ID generation)
  const pricingIntervals: BackendPricingInterval[] = (serviceData.pricingIntervals || []).map(interval => ({
    duration: interval.duration,
    unit: interval.unit,
    price: interval.price,
    is_base: interval.isBase || false
  }))
  
  // If no pricing intervals but has a base price, create a base interval
  if (pricingIntervals.length === 0 && serviceData.price) {
    pricingIntervals.push({
      duration: 1,
      unit: 'hours',
      price: serviceData.price,
      is_base: true
    })
  }
  
  // Transform attributes
  const attributes: Record<string, BackendAttribute> = {}
  
  Object.entries(serviceData.attributes || {}).forEach(([attributeId, value]) => {
    const spec = attributeSpecs.find(s => s.id === attributeId)
    if (!spec || value === undefined || value === null || value === '') return
    
    switch (spec.type) {
      case 'multiselect':
        if (Array.isArray(value) && value.length > 0) {
          const labels = value.map(val => 
            spec.options?.find(opt => opt.value === val)?.label || val
          )
          attributes[attributeId] = {
            type: 'multiselect',
            field_name: spec.name,
            required: spec.required || false,
            values: value,
            labels: labels
          }
        }
        break
        
      case 'select':
        if (value) {
          const option = spec.options?.find(opt => opt.value === value)
          attributes[attributeId] = {
            type: 'select',
            field_name: spec.name,
            required: spec.required || false,
            value: value,
            label: String(option?.label || value)
          }
        }
        break
        
      case 'text':
      case 'textarea': 
      case 'number':
      case 'boolean':
        attributes[attributeId] = {
          type: spec.type,
          field_name: spec.name,
          required: spec.required || false,
          value: value
        }
        break
    }
  })
  
  return {
    category_id: isUpdate 
      ? getCategoryIdFromSlug(serviceData.categoryId || '') 
      : getCategoryNumericIdFromSlug(serviceData.categoryId || ''),
    title: serviceData.title || '',
    description: serviceData.description || '',
    status: 'draft',
    service_item_id: serviceData.serviceItemId || '',
    service_item_name: serviceItem?.name || '',
    sub_service_id: serviceData.subServiceId || '',
    sub_service_name: subService?.name || '',
    base_price: serviceData.price || 0,
    currency: serviceData.currency || 'USD',
    pricing_intervals: pricingIntervals,
    attributes,
    selected_instruments: serviceData.selectedInstruments || [],
    selected_instrument_set_id: serviceData.selectedInstrumentSet ? Number(serviceData.selectedInstrumentSet) : null
  } as CreateServicePayload;
}
