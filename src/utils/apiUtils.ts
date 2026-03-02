import { useEffect, useState } from 'react'
import { api } from '@/services/apiService'

export const isSuccessStatusCode = (statusCode?: number): boolean => {
  if (!statusCode) return false
  return statusCode >= 200 && statusCode < 300
}

interface UseFetchOptions<T> {
  endpoint: string | null
  mapResponse?: (data: any) => T[]
  deps?: any[]
}

export const useFetchList = <T>({
  endpoint,
  mapResponse,
  deps = []
}: UseFetchOptions<T>) => {
  const [data, setData] = useState<T[]>([])
  const [loading, setLoading] = useState(true)

  const fetchData = async () => {
    try {
      if (!endpoint) return
      const response = await api.get(endpoint)
      if (isSuccessStatusCode(response.status)) {
        const results = mapResponse
          ? mapResponse(response.data)
          : (response.data as { results: T[] })?.results ?? []
        setData(results)
      }
    } catch (error) {
      console.error('Error al cargar datos:', error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (!endpoint) return

    fetchData()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [endpoint, ...(deps || [])])

  return { data, loading }
}

export default useFetchList
