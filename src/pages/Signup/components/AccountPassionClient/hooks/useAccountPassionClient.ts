import { useEffect, useState } from 'react'
import { api } from '@/services/apiService'
import { isSuccessStatusCode } from '@/utils/apiUtils'
import { PropsApiResponse, ResultsApiResponse } from '@/types'

const useAccountPassionClient = () => {
  const [loading, setLoading] = useState<boolean>(false)
  const [typesClient, setTypesClient] = useState<ResultsApiResponse[]>([])

  const getTypesClient = async () => {
    try {
      setLoading(true)
      const response = await api.get<PropsApiResponse>('/roles/')
      if (isSuccessStatusCode(response?.status)) {
        setTypesClient(response.data.results)
      }
    } catch (error) {
      console.error(error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    getTypesClient()
  }, [])

  return {
    typesClient,
    loading
  }
}

export default useAccountPassionClient
