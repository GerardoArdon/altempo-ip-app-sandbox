import React, { useState, useCallback } from 'react'
import { useTranslation } from 'react-i18next'
import { ServiceFormData } from '../../types/serviceTaxonomy.types'
import { useServiceFormStore } from '../../store/useServiceFormStore'
import CommonFieldsV2 from './fields/CommonFieldsV2'

interface ServiceCardProps {
  service: ServiceFormData
  index: number
}

const ServiceCard: React.FC<ServiceCardProps> = ({ service, index }) => {
  const { t } = useTranslation('services')
  const [isExpanded, setIsExpanded] = useState(true)
  const { removeService, validateService, updateService, getCategory, getServiceItem, getSubService } = useServiceFormStore()
  
  const validation = validateService(service.id)
  const hasErrors = !validation.isValid
  const hasWarnings = Object.keys(validation.warnings).length > 0

  // Get taxonomy info for display
  const category = getCategory(service.categoryId)
  const serviceItem = getServiceItem(service.categoryId, service.serviceItemId)
  const subService = getSubService(service.categoryId, service.serviceItemId, service.subServiceId)

  const handleDelete = () => {
    if (window.confirm(t('formV2.serviceCard.confirmDelete'))) {
      removeService(service.id)
    }
  }

  const handleUpdate = useCallback((updates: Partial<ServiceFormData>) => {
    updateService(service.id, updates)
  }, [service.id, updateService])

  const getStatusIcon = () => {
    if (service.isCompleted && !hasErrors) {
      return (
        <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
          <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
      )
    } else if (hasErrors) {
      return (
        <div className="w-6 h-6 bg-red-500 rounded-full flex items-center justify-center">
          <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </div>
      )
    } else if (hasWarnings) {
      return (
        <div className="w-6 h-6 bg-yellow-500 rounded-full flex items-center justify-center">
          <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
          </svg>
        </div>
      )
    } else {
      return (
        <div className="w-6 h-6 bg-gray-300 rounded-full flex items-center justify-center">
          <svg className="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
          </svg>
        </div>
      )
    }
  }

  const getServiceTypeLabel = () => {
    const parts = []
    if (category) parts.push(category.name)
    if (serviceItem) parts.push(serviceItem.name)
    if (subService) parts.push(subService.name)
    return parts.join(' • ') || t('formV2.serviceCard.uncategorizedService')
  }

  return (
    <div className={`border rounded-lg bg-white shadow-sm transition-all duration-200 ${
      hasErrors ? 'border-red-200 bg-red-50' : 
      hasWarnings ? 'border-yellow-200 bg-yellow-50' : 
      service.isCompleted ? 'border-green-200 bg-green-50' : 'border-gray-200'
    }`}>
      {/* Card Header */}
      <div className="px-6 py-4 border-b border-gray-200">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            {getStatusIcon()}
            <div>
              <h3 className="text-lg font-medium text-gray-900">
                {service.title || t('formV2.serviceCard.serviceNumber', { number: index + 1 })}
              </h3>
              <p className="text-sm text-gray-500">
                {getServiceTypeLabel()}
              </p>
            </div>
          </div>
          
          <div className="flex items-center space-x-2">
            {/* Expand/Collapse Button */}
            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className="p-2 text-gray-400 hover:text-gray-600 transition-colors"
              title={isExpanded ? t('formV2.serviceCard.collapse') : t('formV2.serviceCard.expand')}
            >
              <svg 
                className={`w-5 h-5 transition-transform duration-200 ${isExpanded ? 'rotate-180' : ''}`}
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            
            {/* Delete Button */}
            <button
              onClick={handleDelete}
              className="p-2 text-gray-400 hover:text-red-600 transition-colors"
              title={t('formV2.serviceCard.deleteService')}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
            </button>
          </div>
        </div>

        {/* Validation Messages */}
        {(hasErrors || hasWarnings) && (
          <div className="mt-3">
            {hasErrors && (
              <div className="text-sm text-red-600 mb-2">
                <p className="font-medium">{t('formV2.serviceCard.pleaseFixErrors')}</p>
                <ul className="list-disc list-inside space-y-1 mt-1">
                  {Object.values(validation.errors).map((error, idx) => (
                    <li key={idx}>{error}</li>
                  ))}
                </ul>
              </div>
            )}
            {hasWarnings && (
              <div className="text-sm text-yellow-600">
                <p className="font-medium">{t('formV2.serviceCard.suggestions')}</p>
                <ul className="list-disc list-inside space-y-1 mt-1">
                  {Object.values(validation.warnings).map((warning, idx) => (
                    <li key={idx}>{warning}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Card Content */}
      {isExpanded && (
        <div className="px-6 py-4">
          <CommonFieldsV2 service={service} onUpdate={handleUpdate} />
        </div>
      )}
    </div>
  )
}

export default ServiceCard
