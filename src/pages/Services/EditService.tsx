import React, { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { Footer, Loader } from '@/components'
import TitleHeader from '@/components/Title'
import AvailabilityToggle from '@/components/AvailabilityToggle'
import ServiceFormContainer from './components/ServiceForm/ServiceFormContainer'
import { useServiceStore, ApiServiceResponse } from './store/service.store'
import { useServiceFormStore } from './store/useServiceFormStore'
import { useAuthStore } from '@/store/authStore'
import cn from 'classnames'
import styles from './styles'

const EditService: React.FC = () => {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { musicProjectId, user } = useAuthStore()
  const { fetchService, isLoading, error } = useServiceStore()
  const { setEditMode, populateServiceFromApi, clearServices } = useServiceFormStore()
  
  const [service, setService] = useState<ApiServiceResponse | null>(null)
  const [serviceLoading, setServiceLoading] = useState(true)

  // Check if user can edit this service
  const canEdit = user && musicProjectId && service?.music_project === musicProjectId

  // Clear form state when component unmounts to prevent data leak to NewService
  useEffect(() => {
    return () => {
      clearServices()
    }
  }, [])

  useEffect(() => {
    if (!id || !musicProjectId) {
      navigate('/services')
      return
    }

    const loadService = async () => {
      setServiceLoading(true)
      
      try {
        // Fetch only the specific service we need
        const serviceData = await fetchService(musicProjectId, parseInt(id))
        
        setService(serviceData)
        populateServiceFromApi(serviceData)
        setEditMode(true, serviceData.id)
      } catch (error) {
        console.error('Error loading service:', error)
        navigate('/services')
      } finally {
        setServiceLoading(false)
      }
    }

    loadService()
  }, [id, musicProjectId, fetchService, navigate, populateServiceFromApi, setEditMode])

  // Redirect if user can't edit
  useEffect(() => {
    if (service && !canEdit) {
      navigate('/services')
    }
  }, [service, canEdit, navigate])

  if (serviceLoading || isLoading) {
    return (
      <div className={cn(styles)}>
        <AvailabilityToggle />
        <div className="flex items-center justify-center py-12">
          <Loader loading={true} />
          <span className="ml-4 text-gray-600">Cargando servicio...</span>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className={cn(styles)}>
        <AvailabilityToggle />
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-4">
          <div className="flex">
            <div className="text-red-400">⚠️</div>
            <div className="ml-3 w-full justify-start">
              <h3 className="text-sm font-medium text-red-800">Error al cargar el servicio</h3>
              <div className="mt-2 text-sm text-red-700">{error}</div>
              <button 
                onClick={() => navigate('/services')}
                className="mt-3 bg-red-100 px-3 py-1 rounded text-red-800 hover:bg-red-200"
              >
                Volver a servicios
              </button>
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (!service) {
    return (
      <div className={cn(styles)}>
        <AvailabilityToggle />
        <div className="text-center py-12">
          <h3 className="text-lg font-medium text-gray-900 mb-2">Servicio no encontrado</h3>
          <p className="text-gray-500 mb-4">
            El servicio que intentas editar no existe o no tienes permisos para editarlo.
          </p>
          <button 
            onClick={() => navigate('/services')}
            className="bg-violet-600 text-white px-4 py-2 rounded hover:bg-violet-700"
          >
            Volver a servicios
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className={cn(styles)}>
      <AvailabilityToggle />
      
      <TitleHeader
        title={`Editar servicio: ${service.title}`}
        description="Modifica los detalles de tu servicio. Los cambios se aplicarán inmediatamente."
      />

      <div className="mb-4 w-full justify-start">
        <button
          onClick={() => navigate('/services')}
          className="flex items-center gap-2 text-gray-600 hover:text-gray-800 transition-colors"
        >
          <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path d="M19 12H5m7-7-7 7 7 7" />
          </svg>
          Volver a servicios
        </button>
      </div>

      {/* Reuse the existing ServiceFormContainer for editing */}
      <ServiceFormContainer />

      <div className="w-full mt-8">
        <Footer />
      </div>
    </div>
  )
}

export default EditService