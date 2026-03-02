import { useState, useEffect } from 'react'
import { api } from '@/services/apiService'
import { ServiceSummary } from '../components/ServiceCard'

interface UseServiceSummaryResult {
  services: ServiceSummary[]
  isLoading: boolean
  error: string | null
}

const useServiceSummary = (musicProjectId: number | null): UseServiceSummaryResult => {
  const [services, setServices] = useState<ServiceSummary[]>([])
  const [isLoading, setIsLoading] = useState<boolean>(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchServiceSummary = async () => {
      if (!musicProjectId) {
        setIsLoading(false)
        return
      }

      setIsLoading(true)
      setError(null)

      try {
        const response = await api.get<ServiceSummary[]>(
          `/musician/projects/${musicProjectId}/services/summary/`
        )

        if (response && response.status >= 200 && response.status < 300) {
          // Get top 3 services
          const topServices = response.data.slice(0, 3)
          setServices(topServices)
        } else {
          throw new Error('Error al cargar los servicios')
        }
      } catch (err: any) {
        console.error('Error fetching service summary:', err)
        setError(err?.message || 'Error al cargar los servicios')
      } finally {
        setIsLoading(false)
      }
    }

    fetchServiceSummary()
  }, [musicProjectId])

  return {
    services,
    isLoading,
    error
  }
}

export default useServiceSummary
