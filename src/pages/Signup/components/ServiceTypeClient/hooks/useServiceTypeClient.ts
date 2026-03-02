import { api } from '@/services/apiService'
import { PropsApiResponse, ResultsApiResponse } from '@/types'
import { isSuccessStatusCode } from '@/utils/apiUtils'
import { useEffect, useState } from 'react'

const useServiceTypeClient = () => {
  const [loading, setLoading] = useState<boolean>(false)
  const [services, setServices] = useState<ResultsApiResponse[]>([])

  const getDifficults = async () => {
    try {
      setLoading(true)

      const response = await api.get<PropsApiResponse>('/categories/')

      if (isSuccessStatusCode(response?.status)) {
        setServices(response.data.results)
      }
    } catch (error) {
      console.error(error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    getDifficults()
  }, [])

  return {
    loading,
    services
  }
}

export default useServiceTypeClient
