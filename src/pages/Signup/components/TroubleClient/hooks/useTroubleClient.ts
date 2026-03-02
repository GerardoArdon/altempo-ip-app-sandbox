import { useEffect, useState } from 'react'
import { api } from '@/services/apiService'
import {
  PropsApiResponseDifficults,
  ResultsDifficultsApiResponse
} from '@/types'
import { isSuccessStatusCode } from '@/utils/apiUtils'

const useTroubleClient = (client_type: number) => {
  const [loading, setLoading] = useState<boolean>(false)
  const [optionsDifficults, setOptionsDifficults] = useState<
    ResultsDifficultsApiResponse[]
  >([])

  const getDifficults = async () => {
    try {
      setLoading(true)

      const response = await api.get<PropsApiResponseDifficults>(
        `/clients/difficulties/?role=${client_type}`
      )

      if (isSuccessStatusCode(response?.status)) {
        setOptionsDifficults(response.data.results)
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
    optionsDifficults
  }
}

export default useTroubleClient
