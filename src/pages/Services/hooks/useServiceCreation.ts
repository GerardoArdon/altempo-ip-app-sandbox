import { useState } from 'react'
import { useServiceFormStore } from '../store/useServiceFormStore'
import { useServiceStore } from '../store/service.store'
import { transformServiceForBackend } from '../utils/serviceAPI'
import { useAuthStore } from '@/store/authStore'

interface UseServiceCreationResult {
  isCreating: boolean
  error: string | null
  createServices: (serviceIds?: string[]) => Promise<void>
  clearError: () => void
}

export const useServiceCreation = (): UseServiceCreationResult => {
  const [isCreating, setIsCreating] = useState(false)
  const [error, setError] = useState<string | null>(null)
  
  // Stores
  const { services: formServices } = useServiceFormStore()
  const { createService } = useServiceStore()
  const { musicProjectId } = useAuthStore()
  
  const clearError = () => setError(null)
  
  const createServices = async (serviceIds?: string[]): Promise<void> => {
    if (!musicProjectId) {
      setError('No hay proyecto de música seleccionado')
      return
    }
    
    // Get services to create (either specified ones or all completed services)
    const servicesToCreate = serviceIds 
      ? formServices.filter(s => serviceIds.includes(s.id) && s.isCompleted)
      : formServices.filter(s => s.isCompleted)
    
    if (servicesToCreate.length === 0) {
      setError('No hay servicios completados para crear')
      return
    }
    
    setIsCreating(true)
    setError(null)
    
    try {
      const creationPromises = servicesToCreate.map(async (serviceData) => {
        // Transform to backend format (isUpdate = false for POST requests with numeric category_id)
        const backendPayload = transformServiceForBackend(serviceData, false)
        
        // Create the service (category_id is handled internally by the store)
        return await createService(backendPayload)
      })
      
      const results = await Promise.allSettled(creationPromises)
      
      // Check for failures
      const failures = results.filter((result): result is PromiseRejectedResult => 
        result.status === 'rejected'
      )
      
      if (failures.length > 0) {
        const errorMessage = `${failures.length} servicios fallaron al crearse: ${
          failures.map(f => f.reason?.message || 'Error desconocido').join(', ')
        }`
        setError(errorMessage)
        console.error('Errores en creación de servicios:', failures)
      }
      
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Error desconocido al crear servicios'
      setError(errorMessage)
      console.error('Error general en creación de servicios:', error)
    } finally {
      setIsCreating(false)
    }
  }
  
  return {
    isCreating,
    error,
    createServices,
    clearError
  }
}
