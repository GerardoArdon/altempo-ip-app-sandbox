import React, { useEffect } from 'react'
import { useServiceStore } from './store/service.store'
import { useAuthStore } from '@/store/authStore'
import ServiceListCard from './components/ServiceCard'
import { Loader } from '@/components'

const ServiceListPage: React.FC = () => {
  const { services, isLoading, error, fetchServices, clearError } = useServiceStore()
  const { musicProjectId } = useAuthStore()

  // Fetch services on mount
  useEffect(() => {
    if (musicProjectId) {
      fetchServices(musicProjectId)
    }
  }, [musicProjectId, fetchServices])

  // Clear error on unmount
  useEffect(() => {
    return () => clearError()
  }, [clearError])

  if (!musicProjectId) {
    return (
      <div className="max-w-7xl mx-auto py-12">
        <div className="text-center">
          <div className="w-24 h-24 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-12 h-12 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16c-.77.833.192 2.5 1.732 2.5z" />
            </svg>
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">No hay proyecto seleccionado</h3>
          <p className="text-gray-500">
            Necesitas tener un proyecto de música seleccionado para ver tus servicios.
          </p>
        </div>
      </div>
    )
  }

  if (isLoading) {
    return (
      <div className="max-w-7xl mx-auto py-12">
        <div className="text-center">
          <Loader loading={true} />
          <p className="mt-4 text-gray-600">Cargando servicios...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="max-w-7xl mx-auto py-12">
        <div className="bg-red-50 border border-red-200 rounded-md p-6">
          <div className="flex">
            <div className="flex-shrink-0">
              <svg className="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
              </svg>
            </div>
            <div className="ml-3">
              <h3 className="text-sm font-medium text-red-800">Error al cargar servicios</h3>
              <div className="mt-2 text-sm text-red-700">
                <p>{error}</p>
              </div>
              <div className="mt-4">
                <div className="flex space-x-2">
                  <button
                    onClick={() => musicProjectId && fetchServices(musicProjectId)}
                    className="bg-red-100 px-3 py-2 rounded-md text-red-800 hover:bg-red-200 text-sm"
                  >
                    Reintentar
                  </button>
                  <button
                    onClick={clearError}
                    className="bg-red-100 px-3 py-2 rounded-md text-red-800 hover:bg-red-200 text-sm"
                  >
                    Cerrar
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Mis Servicios</h2>
            <p className="text-gray-600 mt-1">
              {services.length === 0 
                ? 'Aún no tienes servicios publicados'
                : `${services.length} ${services.length === 1 ? 'servicio' : 'servicios'} encontrado${services.length === 1 ? '' : 's'}`
              }
            </p>
          </div>
          
          <div className="flex items-center space-x-3">
            <button
              onClick={() => musicProjectId && fetchServices(musicProjectId)}
              className="px-4 py-2 bg-gray-100 text-gray-700 rounded-md hover:bg-gray-200 transition-colors"
            >
              Actualizar
            </button>
          </div>
        </div>
      </div>

      {/* Services Grid */}
      {services.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {services.map((service) => (
            <div key={service.id}>
              <ServiceListCard 
                service={{
                  id: String(service.id),
                  title: service.title,
                  description: service.description,
                  categoryId: String(service.category.id),
                  serviceItemId: String(service.item.id),
                  subServiceId: String(service.specific_service.id),
                  price: service.extra_fields?.base_price || '0',
                  currency: service.extra_fields?.currency || 'USD',
                  pricingIntervals: (service.pricing_intervals || []).map((interval: any) => ({
                    id: interval.id,
                    duration: interval.duration,
                    unit: interval.unit,
                    price: interval.price,
                    isBase: interval.is_base
                  })),
                  attributes: service.extra_fields || {},
                  selectedInstruments: service.extra_fields?.selected_instruments || [],
                  selectedInstrumentSet: service.extra_fields?.selected_instrument_set_id || undefined,
                  isCompleted: service.is_active,
                  isActive: service.is_active,
                  createdAt: service.created_at,
                  updatedAt: service.updated_at
                }}
              />
            </div>
          ))}
        </div>
      ) : (
        /* Empty State */
        <div className="text-center py-12">
          <div className="w-24 h-24 bg-violet-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-12 h-12 text-violet-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a1 1 0 011-1h1a1 1 0 011 1v1m-4 0h4m6 0V5a1 1 0 011-1h1a1 1 0 011 1v1m-4 0h4" />
            </svg>
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">No tienes servicios publicados</h3>
          <p className="text-gray-500 max-w-md mx-auto mb-6">
            Una vez que crees y publiques servicios desde la sección de gestión, aparecerán aquí.
          </p>
          <button
            onClick={() => window.location.href = '/services/manage'}
            className="px-6 py-3 bg-violet-600 text-white rounded-md hover:bg-violet-700 transition-colors"
          >
            Crear mi primer servicio
          </button>
        </div>
      )}
    </div>
  )
}

export default ServiceListPage
