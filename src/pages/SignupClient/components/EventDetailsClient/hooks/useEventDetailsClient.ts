import { useState } from 'react'
import { ResultsSimpleApiResponse } from '@/types'
import useFetchList from '@/utils/apiUtils'

export interface PropsDataEventGoals {
  id: number
  name: string
  description: string
  allow_custom_message: boolean
  customer_lifecycle: number
}

export interface PropsAmbienceType {
  id: number
  name: string
  image: string
}

export interface PropsMusicGenre {
  id: string
  name: string
}

const useEventDetailsClient = () => {
  const [activeId, setActiveId] = useState<number | null>(null)
  const { data, loading } = useFetchList<ResultsSimpleApiResponse>({
    endpoint: '/orders/customer-lifecycles/'
  })

  const { data: dataEventGoals, loading: loadingEventGoals } =
    useFetchList<PropsDataEventGoals>({
      endpoint: activeId
        ? `/orders/event-goals/?customer_lifecycle=${activeId}`
        : null,
      deps: [activeId]
    })

  const { data: dataAmbienceTypes, loading: loadingAmbienceTypes } =
    useFetchList<PropsAmbienceType>({
      endpoint: '/orders/music-ambience-types/'
    })

  const { data: dataMusicalGenres } = useFetchList<PropsMusicGenre>({
    endpoint: '/musical-genres/'
  })

  return {
    data,
    loading,
    activeId,
    dataEventGoals,
    loadingEventGoals,
    dataAmbienceTypes,
    loadingAmbienceTypes,
    dataMusicalGenres,
    setActiveId
  }
}

export default useEventDetailsClient
