import React from 'react'
import { ServiceFormData } from '../../types/serviceTaxonomy.types'
import { useServiceFormStore } from '../../store/useServiceFormStore'
import { currencies } from '../../data/serviceTemplates'

interface ServicePreviewProps {
  service: ServiceFormData
}

const ServicePreview: React.FC<ServicePreviewProps> = ({ service }) => {
  const { getCategory, getServiceItem, getSubService, getAttributeSpecs } = useServiceFormStore()

  const getCurrencySymbol = (currencyCode?: string) => {
    if (!currencyCode) return '$'
    const currency = currencies.find(c => c.value === currencyCode)
    return currency?.symbol || currencyCode
  }

  const getServiceTypeIcon = (categoryId: string) => {
    const icons = {
      aprendizaje: '🎓',
      'event-ambiance': '�',
      recording: '�️',
      composition: '✍️',
      mixing: '🎛️'
    }
    return icons[categoryId as keyof typeof icons] || '🎵'
  }

  const formatAvailability = () => {
    if (!service.availability?.schedule) return 'Horario no establecido'
    
    const availableDays = service.availability.schedule
      .filter(slot => slot.available)
      .map(slot => `${slot.day} ${slot.startTime}-${slot.endTime}`)
    
    return availableDays.length > 0 ? availableDays.join(', ') : 'Disponibilidad no establecida'
  }

  // Get taxonomy information
  const category = getCategory(service.categoryId)
  const serviceItem = getServiceItem(service.categoryId, service.serviceItemId)
  const subService = getSubService(service.categoryId, service.serviceItemId, service.subServiceId)
  const attributeSpecs = getAttributeSpecs(service.categoryId, service.serviceItemId, service.subServiceId)

  return (
    <div className="bg-white border border-gray-200 rounded-lg shadow-sm overflow-hidden">
      {/* Header */}
      <div className="px-6 py-4 border-b border-gray-200 bg-gray-50">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <span className="text-2xl">{getServiceTypeIcon(service.categoryId)}</span>
            <div>
              <h3 className="text-lg font-semibold text-gray-900">
                {service.title || 'Servicio Sin Título'}
              </h3>
              <p className="text-sm text-gray-500">
                {category?.name || 'Categoría'} • {serviceItem?.name || 'Servicio'} • {subService?.name || 'Especificación'}
              </p>
            </div>
          </div>
          <div className="text-right">
            <div className="text-2xl font-bold text-violet-600">
              {getCurrencySymbol(service.currency)}{service.price || 0}
            </div>
            <div className="text-sm text-gray-500">
              por servicio
            </div>
          </div>
        </div>
      </div>

        {/* Content */}
        <div className="px-6 py-4">
          {/* Description */}
          <div className="mb-4">
            <h4 className="text-sm font-medium text-gray-900 mb-2">Descripción</h4>
            <p className="text-sm text-gray-600">
              {service.description || 'Sin descripción'}
            </p>
          </div>

          {/* Dynamic attributes */}
          {attributeSpecs && attributeSpecs.length > 0 && (
            <div className="mb-4">
              <h4 className="text-sm font-medium text-gray-900 mb-2">Detalles del Servicio</h4>
              <div className="space-y-3">
                {attributeSpecs.map((spec) => {
                  const value = service.attributes?.[spec.id]
                  if (!value || (Array.isArray(value) && value.length === 0)) return null

                  return (
                    <div key={spec.id}>
                      {spec.type === 'select' && !Array.isArray(value) && (
                        <div className="text-sm">
                          <span className="font-medium">{spec.name}:</span> 
                          <span className="ml-2">
                            {spec.options?.find((opt: any) => opt.value === value)?.label || value}
                          </span>
                        </div>
                      )}
                      
                      {spec.type === 'multiselect' && Array.isArray(value) && (
                        <div>
                          <span className="font-medium text-sm">{spec.name}:</span>
                          <div className="flex flex-wrap gap-1 mt-1">
                            {value.map((val) => (
                              <span key={val} className="inline-flex items-center px-2 py-1 rounded-full text-xs bg-blue-100 text-blue-800">
                                {spec.options?.find((opt: any) => opt.value === val)?.label || val}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}

                      {(spec.type === 'text' || spec.type === 'textarea') && (
                        <div className="text-sm">
                          <span className="font-medium">{spec.name}:</span> 
                          <span className="ml-2">{value}</span>
                        </div>
                      )}

                      {spec.type === 'number' && (
                        <div className="text-sm">
                          <span className="font-medium">{spec.name}:</span> 
                          <span className="ml-2">{value}</span>
                        </div>
                      )}

                      {spec.type === 'boolean' && value === true && (
                        <div className="text-sm">
                          <span className="font-medium">{spec.name}:</span> 
                          <span className="ml-2 text-green-600">Sí</span>
                        </div>
                      )}
                    </div>
                  )
                })}
              </div>
            </div>
          )}        {/* Availability */}
        <div className="mb-4">
          <h4 className="text-sm font-medium text-gray-900 mb-2">Disponibilidad</h4>
          <p className="text-sm text-gray-600">
            {formatAvailability()}
          </p>
        </div>

        {/* Booking advance */}
        {service.availability?.bookingAdvance && (
          <div className="text-sm text-gray-600">
            <span className="font-medium">Tiempo de Reserva:</span> {service.availability.bookingAdvance} horas mínimo
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="px-6 py-3 bg-gray-50 border-t border-gray-200">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            {service.isCompleted ? (
              <div className="flex items-center text-green-600">
                <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span className="text-sm font-medium">Completo</span>
              </div>
            ) : (
              <div className="flex items-center text-yellow-600">
                <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                </svg>
                <span className="text-sm font-medium">Incompleto</span>
              </div>
            )}
          </div>
          <button className="px-4 py-2 bg-violet-600 text-white rounded-md hover:bg-violet-700 transition-colors text-sm font-medium">
            Reservar Ahora
          </button>
        </div>
      </div>
    </div>
  )
}

export default ServicePreview
