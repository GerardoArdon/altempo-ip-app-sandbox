// src/hooks/useCatalogs.ts
import { useEffect, useState } from 'react'
import { api } from '@/services/apiService'
import { GenericObject, toLabelValue } from '@/utils/convertObjects'
import { Catalogs } from '../interface/Catalogs'

const initialCatalogs: Catalogs = {
  countries: [],
  genders: [],
  referral_source: []
}

const useCatalogs = () => {
  const [catalogs, setCatalogs] = useState<Catalogs>(initialCatalogs)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<Error | null>(null)

  const getCatalogs = async () => {
    setLoading(true)
    setError(null)
    try {
      const [countries, genders, referral_source] = await Promise.all([
        api
          .get<GenericObject[]>('/countries/')
          .then((res) => toLabelValue(res.data)),
        api
          .get<GenericObject[]>('/genders/')
          .then((res) => toLabelValue(res.data)),
        api
          .get<GenericObject[]>('/referral-sources/')
          .then((res) => toLabelValue(res.data))
      ])
      setCatalogs({ countries, genders, referral_source })
    } catch (err: any) {
      setError(err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    getCatalogs()
  }, [])

  return { catalogs, loading, error, reload: getCatalogs }
}

export default useCatalogs
