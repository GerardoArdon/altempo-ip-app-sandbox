import { useEffect, useState } from 'react'
import { api } from '@/services/apiService'
import { isSuccessStatusCode } from '@/utils/apiUtils'
import { BasePropsApiResponse } from '@/types'

export interface ResultsEventType {
  id: number
  name: string
  allow_custom_message: boolean
  image: string
}
interface PropsApiResponse extends BasePropsApiResponse {
  results: ResultsEventType[]
}

const useEventTypeClient = () => {
  const [loading, setLoading] = useState<boolean>(true)
  const [eventTypesClient, setEventTypesClient] = useState<ResultsEventType[]>(
    []
  )

  const getTypesEventClient = async () => {
    try {
      setLoading(true)
      const response = await api.get<PropsApiResponse>('/orders/event-types/')
      if (isSuccessStatusCode(response.status)) {
        setEventTypesClient(response.data.results)
      }
    } catch (error) {
      console.error(error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    getTypesEventClient()
  }, [])

  return {
    loading,
    eventTypesClient
  }
}

export default useEventTypeClient
