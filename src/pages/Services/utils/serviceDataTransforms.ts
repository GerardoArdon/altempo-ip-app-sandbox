import { AttributeSpec, ServiceFormData } from '../types/serviceTaxonomy.types'

export interface DatabaseAttribute {
  values?: string[]
  labels?: string[]
  value?: any
  type: string
  field_name: string
}

export interface DatabaseServiceData {
  id: string
  title: string
  description: string
  category_id: string
  service_item_id: string
  sub_service_id: string
  price: number
  currency: string
  pricing_intervals?: {
    duration: number
    unit: string
    price: number
    is_base: boolean
  }[]
  selected_instruments?: string[]
  selected_instrument_set?: number
  attributes: Record<string, DatabaseAttribute>
  created_at: string
  updated_at: string
}

/**
 * Transform frontend form data to database-ready format
 */
export const transformServiceForDatabase = (
  serviceData: ServiceFormData,
  attributeSpecs: AttributeSpec[]
): DatabaseServiceData => {
  // Transform attributes to database format
  const transformedAttributes: Record<string, DatabaseAttribute> = {}
  
  Object.entries(serviceData.attributes).forEach(([attributeId, value]) => {
    const spec = attributeSpecs.find(s => s.id === attributeId)
    if (!spec) return
    
    switch (spec.type) {
      case 'multiselect':
        if (Array.isArray(value) && value.length > 0) {
          // Store both values and labels for better data integrity
          const labels = value.map(val => 
            spec.options?.find(opt => opt.value === val)?.label || val
          )
          
          transformedAttributes[attributeId] = {
            values: value,
            labels: labels,
            type: 'multiselect',
            field_name: spec.name
          }
        }
        break
        
      case 'select':
        if (value) {
          // const option = spec.options?.find(opt => opt.value === value)
          transformedAttributes[attributeId] = {
            value: value,
            type: 'select',
            field_name: spec.name
          }
        }
        break
        
      case 'text':
      case 'textarea':
      case 'number':
      case 'price':
      case 'boolean':
      case 'time':
      case 'duration':
      case 'email':
      case 'phone':
      case 'url':
        if (value !== undefined && value !== null && value !== '') {
          transformedAttributes[attributeId] = {
            value: value,
            type: spec.type,
            field_name: spec.name
          }
        }
        break
    }
  })
  
  return {
    id: serviceData.id || '',
    title: serviceData.title || '',
    description: serviceData.description || '',
    category_id: serviceData.categoryId || '',
    service_item_id: serviceData.serviceItemId || '',
    sub_service_id: serviceData.subServiceId || '',
    price: serviceData.price || 0,
    currency: serviceData.currency || 'USD',
    pricing_intervals: serviceData.pricingIntervals?.map(interval => ({
      duration: interval.duration,
      unit: interval.unit,
      price: interval.price,
      is_base: interval.isBase || false
    })),
    selected_instruments: serviceData.selectedInstruments,
    selected_instrument_set: serviceData.selectedInstrumentSet,
    attributes: transformedAttributes,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  }
}

/**
 * Transform database data back to frontend format
 */
export const transformServiceFromDatabase = (
  dbData: DatabaseServiceData
): Partial<ServiceFormData> => {
  const attributes: Record<string, any> = {}
  
  Object.entries(dbData.attributes).forEach(([attributeId, attrData]) => {
    if (typeof attrData === 'object' && attrData !== null) {
      switch (attrData.type) {
        case 'multiselect':
          attributes[attributeId] = attrData.values || []
          break
        case 'select':
          attributes[attributeId] = attrData.value
          break
        default:
          attributes[attributeId] = attrData.value
      }
    } else {
      // Handle legacy simple format
      attributes[attributeId] = attrData
    }
  })
  
  return {
    id: dbData.id,
    title: dbData.title,
    description: dbData.description,
    categoryId: dbData.category_id,
    serviceItemId: dbData.service_item_id,
    subServiceId: dbData.sub_service_id,
    price: dbData.price,
    currency: dbData.currency,
    pricingIntervals: dbData.pricing_intervals?.map(interval => ({
      id: `interval_${interval.duration}_${interval.unit}`,
      duration: interval.duration,
      unit: interval.unit as "hours" | "minutes",
      price: interval.price,
      isBase: interval.is_base
    })),
    selectedInstruments: dbData.selected_instruments,
    selectedInstrumentSet: dbData.selected_instrument_set,
    attributes
  }
}

/**
 * Validate instrument selection for services that require instruments
 */
export const validateInstrumentSelection = (
  serviceData: ServiceFormData
): { isValid: boolean; errors: string[] } => {
  const errors: string[] = []
  
  // Categories that require instruments
  const INSTRUMENT_REQUIRED_CATEGORIES = [
    'learning',
    'eventsAmbience',
  ]
  
  const INSTRUMENT_REQUIRED_SERVICE_ITEMS = [
    'desarrollo-aprendizaje-instrumentos-canto',
    'musica-en-vivo',
    'ambientacion-musical'
  ]
  
  const requiresInstruments = INSTRUMENT_REQUIRED_CATEGORIES.includes(serviceData.categoryId) || 
                             INSTRUMENT_REQUIRED_SERVICE_ITEMS.includes(serviceData.serviceItemId)
  
  if (!requiresInstruments) {
    return { isValid: true, errors: [] }
  }
  
  // Check if either instruments or instrument set is selected
  const hasIndividualInstruments = serviceData.selectedInstruments && serviceData.selectedInstruments.length > 0
  const hasInstrumentSet = serviceData.selectedInstrumentSet !== undefined && serviceData.selectedInstrumentSet !== null
  
  if (!hasIndividualInstruments && !hasInstrumentSet) {
    errors.push('Este tipo de servicio requiere la selección de instrumentos o un set de instrumentos')
  }
  
  return {
    isValid: errors.length === 0,
    errors
  }
}
