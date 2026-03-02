import { api } from '@/services/apiService'
import { ResultsApiResponse, PropsApiResponse } from '@/types'
import { isSuccessStatusCode } from '@/utils/apiUtils'
import { useEffect, useState } from 'react'

const useAccountTypeClient = () => {
  const [loading, setLoading] = useState<boolean>(false)
  const [accountTypes, setAccountTypesClient] = useState<ResultsApiResponse[]>(
    []
  )

  const getTypesClient = async () => {
    try {
      setLoading(true)
      const response = await api.get<PropsApiResponse>('/clients/types/')

      if (isSuccessStatusCode(response?.status)) {
        setAccountTypesClient(response.data.results)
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
    loading,
    accountTypes
  }
}

export default useAccountTypeClient
