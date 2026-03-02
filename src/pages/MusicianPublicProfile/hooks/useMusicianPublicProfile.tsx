import { useState, useEffect } from 'react'
import { useParams, useSearchParams } from 'react-router-dom'
import { api } from '@/services/apiService'
import { isSuccessStatusCode } from '@/utils/apiUtils'
import { ProjectInstrument } from '@/types/musicProject.model'

interface MusicianProfileData {
  id: number
  name: string
  biography: string
  number_students: number
  number_courses: number
  years_of_experience: number
  profile_image?: string | null
  cover_image?: string | null
  music_genre_tags: Array<{ name: string }>
  gallery: Array<{ image: string }>
  instruments: Array<ProjectInstrument>
  services?: any[]
  suggested_price?: { price?: number }
  orderservices: any[]
  languages: Array<{ name: string }>
  country: { name: string },
  score: number
}

const useMusicianPublicProfile = () => {
  const { musicProjectId } = useParams<{ musicProjectId: string }>()
  const [searchParams] = useSearchParams()
  const orderIdParam = searchParams.get('id')
  const [profileData, setProfileData] = useState<MusicianProfileData | null>(null)
  const [isLoading, setIsLoading] = useState<boolean>(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchMusicianProfile = async () => {
      if (!musicProjectId) {
        setError('ID de proyecto musical no proporcionado')
        setIsLoading(false)
        return
      }

      setIsLoading(true)
      setError(null)

      try {
        const query = orderIdParam ? `?order_id=${encodeURIComponent(orderIdParam)}` : ''
        const response = await api.get<MusicianProfileData>(
          `/musician/projects/${musicProjectId}/${query}`
        )
        
        if (response && isSuccessStatusCode(response.status)) {
          setProfileData(response.data)
        } else {
          setError(response?.message || 'Error al cargar el perfil del músico')
        }
      } catch (err: any) {
        setError(err.message || 'Error al cargar el perfil del músico')
        console.error('Failed to load musician profile', err)
      } finally {
        setIsLoading(false)
      }
    }

    fetchMusicianProfile()
  }, [musicProjectId, orderIdParam])

  return {
    profileData,
    isLoading,
    error,
    musicProjectId
  }
}

export default useMusicianPublicProfile
