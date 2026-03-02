import { ServiceFormData, ServiceValidation, AttributeSpec } from '../types/serviceTaxonomy.types'
import { getTaxonomyHelpers } from '../data/serviceTaxonomy'
import i18n from '@/locales/i18n'

/**
 * Utilidades de validación para el sistema de taxonomía de servicios
 */

const t = (key: string, options?: any) => i18n.t(key, { ns: 'services', ...options })

export const validateServiceForm = (service: ServiceFormData): ServiceValidation => {
  const errors: Record<string, any> = {}
  const warnings: Record<string, any> = {}
  const { getAttributeSpecs } = getTaxonomyHelpers()

  // Validar campos básicos requeridos
  if (!service.title?.trim()) {
    errors.title = t('formV2.validation.titleRequired')
  }

  if (!service.categoryId) {
    errors.categoryId = t('formV2.validation.categoryRequired')
  }

  if (!service.serviceItemId) {
    errors.serviceItemId = t('formV2.validation.serviceItemRequired')
  }

  if (!service.subServiceId) {
    errors.subServiceId = t('formV2.validation.subServiceRequired')
  }

  if (service.price !== undefined && service.price < 0) {
    errors.price = t('formV2.validation.pricePositive')
  }

  // Validar atributos basados en la taxonomía
  if (service.categoryId && service.serviceItemId && service.subServiceId) {
    const attributeSpecs = getAttributeSpecs(service.categoryId, service.serviceItemId, service.subServiceId)
    
    attributeSpecs.forEach((spec: AttributeSpec) => {
      const value = service.attributes[spec.id]
      
      // Validación de campo requerido
      if (spec.required && (value === null || value === undefined || value === '')) {
        errors[`attributes.${spec.id}`] = t('formV2.validation.attributeRequired', { name: spec.name })
      }
      
      // Validación específica por tipo
      if (value !== null && value !== undefined && value !== '') {
        switch (spec.type) {
          case 'number':
            if (typeof value !== 'number' || isNaN(value)) {
              errors[`attributes.${spec.id}`] = t('formV2.validation.numberInvalid', { name: spec.name })
            } else {
              if (spec.min !== undefined && value < spec.min) {
                errors[`attributes.${spec.id}`] = t('formV2.validation.numberMin', { name: spec.name, min: spec.min })
              }
              if (spec.max !== undefined && value > spec.max) {
                errors[`attributes.${spec.id}`] = t('formV2.validation.numberMax', { name: spec.name, max: spec.max })
              }
            }
            break
            
          case 'text':
          case 'textarea':
            if (typeof value !== 'string') {
              errors[`attributes.${spec.id}`] = t('formV2.validation.textInvalid', { name: spec.name })
            } else {
              if (spec.validation?.minLength && value.length < spec.validation.minLength) {
                warnings[`attributes.${spec.id}`] = t('formV2.validation.textMinLength', { name: spec.name, minLength: spec.validation.minLength })
              }
              if (spec.validation?.maxLength && value.length > spec.validation.maxLength) {
                errors[`attributes.${spec.id}`] = t('formV2.validation.textMaxLength', { name: spec.name, maxLength: spec.validation.maxLength })
              }
              if (spec.validation?.pattern) {
                const regex = new RegExp(spec.validation.pattern)
                if (!regex.test(value)) {
                  errors[`attributes.${spec.id}`] = t('formV2.validation.invalidFormat', { name: spec.name })
                }
              }
            }
            break
            
          case 'email':
            if (typeof value === 'string') {
              const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
              if (!emailRegex.test(value)) {
                errors[`attributes.${spec.id}`] = t('formV2.validation.emailInvalid', { name: spec.name })
              }
            }
            break
            
          case 'select':
            if (spec.options && !spec.options.some(opt => opt.value === value)) {
              errors[`attributes.${spec.id}`] = t('formV2.validation.selectInvalid', { name: spec.name })
            }
            break
            
          case 'multiselect':
            if (Array.isArray(value)) {
              if (spec.options) {
                const validValues = spec.options.map(opt => opt.value)
                const invalidValues = value.filter(v => !validValues.includes(v))
                if (invalidValues.length > 0) {
                  errors[`attributes.${spec.id}`] = t('formV2.validation.multiselectInvalidValues', { name: spec.name, values: invalidValues.join(', ') })
                }
              }
            } else if (value !== null) {
              errors[`attributes.${spec.id}`] = t('formV2.validation.multiselectInvalid', { name: spec.name })
            }
            break
        }
      }
    })
  }

  // Advertencias adicionales de lógica de negocio
  if (service.price && service.price < 10) {
    warnings.price = t('formV2.validation.priceTooLow')
  }

  if (service.description && service.description.length < 50) {
    warnings.description = t('formV2.validation.descriptionTooShort')
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
    warnings
  }
}

export const getServiceCompletionPercentage = (service: ServiceFormData): number => {
  const { getAttributeSpecs } = getTaxonomyHelpers()
  
  if (!service.categoryId || !service.serviceItemId || !service.subServiceId) return 0
  
  const attributeSpecs = getAttributeSpecs(service.categoryId, service.serviceItemId, service.subServiceId)
  
  // Count basic required fields
  let totalFields = 4 // title, categoryId, serviceItemId, subServiceId
  let completedFields = 0
  
  if (service.title?.trim()) completedFields++
  if (service.categoryId) completedFields++
  if (service.serviceItemId) completedFields++
  if (service.subServiceId) completedFields++
  
  // Count attribute fields
  totalFields += attributeSpecs.filter(spec => spec.required).length
  
  attributeSpecs.forEach(spec => {
    if (spec.required) {
      const value = service.attributes[spec.id]
      if (value !== null && value !== undefined && value !== '') {
        completedFields++
      }
    }
  })
  
  return Math.round((completedFields / totalFields) * 100)
}

export const applyDefaultsToService = (
  service: ServiceFormData,
  defaults: Partial<ServiceFormData>
): ServiceFormData => {
  return {
    ...service,
    ...defaults,
    attributes: {
      ...defaults.attributes,
      ...service.attributes
    }
  }
}
