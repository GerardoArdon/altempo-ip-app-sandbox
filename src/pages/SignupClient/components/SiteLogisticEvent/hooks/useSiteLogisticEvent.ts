import { api } from '@/services/apiService'
import { ResultsApiResponse, SelectOption } from '@/types'
import useFetchList from '@/utils/apiUtils'
import { GenericObject, toLabelValue } from '@/utils/convertObjects'
import { useEffect, useState } from 'react'

export interface PropsSoundPackages {
  description: string
  id: number
  name: string
}

export interface PropsEquipment {
  id: number
  name: string
  description: string
  inventory: number
  image: string | null
}

const useSiteLogisticEvent = () => {
  const [referralSources, setReferralSources] = useState<SelectOption[]>([])

  const { data: dataModality, loading: loadingModality } =
    useFetchList<ResultsApiResponse>({
      endpoint: '/service-modes/'
    })

  const { data: dataEquipment } = useFetchList<PropsEquipment>({
    endpoint: '/equipment/'
  })

  const getReferralSources = async () => {
    try {
      const referral_source = await Promise.all([
        api
          .get<GenericObject[]>('/referral-sources/')
          .then((res) => toLabelValue(res.data))
      ])

      setReferralSources(referral_source[0])
    } catch (error) {
      console.error(error)
    }
  }

  useEffect(() => {
    getReferralSources()
  }, [])

  return {
    dataModality,
    loadingModality,
    dataEquipment,
    referralSources
  }
}

export default useSiteLogisticEvent
