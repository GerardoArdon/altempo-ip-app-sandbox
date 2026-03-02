import { useEffect, useState } from 'react'
import { api } from '@/services/apiService'
import { useAuthStore } from '@/store/authStore'

export interface DashboardMetrics {
  finished_events: number
  next_event: string | null
  last_month_income: number
  total_active_services: number
}

const useDashboardMetrics = () => {
  const { musicProjectId } = useAuthStore()
  const [metrics, setMetrics] = useState<DashboardMetrics | null>(null)
  const [isLoading, setIsLoading] = useState<boolean>(true)
  const [error, setError] = useState<string | null>(null)

  const fetchMetrics = async () => {
    if (!musicProjectId) {
      setIsLoading(false)
      return
    }

    try {
      setIsLoading(true)
      setError(null)
      const response = await api.get<DashboardMetrics>(
        `/musician/projects/${musicProjectId}/dashboard-metrics/`
      )
      setMetrics(response.data)
    } catch (err: any) {
      console.error('Error fetching dashboard metrics:', err)
      setError(err?.message || 'Error al cargar las métricas')
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    fetchMetrics()
  }, [musicProjectId])

  return {
    metrics,
    isLoading,
    error,
    refetch: fetchMetrics
  }
}

export default useDashboardMetrics
