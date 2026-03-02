import { api } from '@/services/apiService'
import { ResultsTypeUserApiResponse, PropsApiResponseUserType } from '@/types'
import { isSuccessStatusCode } from '@/utils/apiUtils'
import { useEffect, useState } from 'react'

const useSignupClientForm = (client_type: number) => {
  const [loading, setLoading] = useState<boolean>(false)
  const [typeUsers, setTypeUsers] = useState<ResultsTypeUserApiResponse[]>([])

  const getTypesUser = async () => {
    try {
      setLoading(true)
      const response = await api.get<PropsApiResponseUserType>(
        `/clients/details?client_type=${client_type}`
      )
      if (isSuccessStatusCode(response?.status)) {
        setTypeUsers(response.data.results)
      }
    } catch (error) {
      console.error(error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    getTypesUser()
  }, [])

  return {
    loading,
    typeUsers
  }
}

export default useSignupClientForm
