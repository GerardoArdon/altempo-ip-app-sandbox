import { Languages, MusicalGenreTag, CategoriesTag, InstrumentsTag } from "@/pages/TalentHunter/hooks/useStudent"
import { api } from "@/services/apiService"
import { useEffect, useState } from "react"

export interface MusicProject {
  id: number
  name: string
  slug: string
  description: string
  owner: number
  project_type: number
  created_at: Date
  members: number[]
  availability_for: string
  number_courses: number
  number_students: number
  score: number
  birth_date: Date
  phone_number: string
  country: number
  manager_name: string
  manager_number: string
  biography: string
  profile_image: string
  cover_image: string
  years_of_experience: number
  music_genre_tags: number[]
  languages: number[]
  topics: number[]
  orderservices: number[]
  instruments: number[]
  categories: number[]
  isProfileInfoCompleted: boolean
  isVerificationStepsCompleted: boolean
  isAvailabilityCompleted: boolean
}

const useMusicians = (props: {
  categories: number[]
  subcategories?: number[]        // Subcategorías (category_ids)
  serviceCategories?: number[]    // Categorías principales (service_category_ids)
  languages: number[]
  music_genre_tags: number[]
  instruments?: number[]          // Instrumentos (instruments_ids)
  orderId?: string | null
}) => {
  const [loadingMusicProject, setLoadingMusicProject] = useState(true)
  const [loadingMore, setLoadingMore] = useState(false)
  const [musicProject, setMusicProject] = useState<MusicProject[]>([])
  const [languages, setLanguages] = useState<Languages[]>([])
  const [genders, setGenders] = useState<MusicalGenreTag[]>([])
  const [instruments, setInstruments] = useState<InstrumentsTag[]>([])
  const [categories, setCategories] = useState<CategoriesTag[]>([])
  const [currentPage, setCurrentPage] = useState(1)
  const [hasMore, setHasMore] = useState(true)
  const pageSize = 20

  const handleMusician = async (page: number, append: boolean = false) => {
    try {
      if (append) {
        setLoadingMore(true)
      } else {
        setLoadingMusicProject(true)
      }

      const params = new URLSearchParams({
        page: page.toString(),
        page_size: pageSize.toString(),
        ...(props.orderId && { order_id: props.orderId }),
        ...(props.categories.length > 0 && { service_category_ids: props.categories.join(",") }),
        ...(props.serviceCategories && props.serviceCategories.length > 0 && { service_category_ids: props.serviceCategories.join(",") }),
        ...(props.subcategories && props.subcategories.length > 0 && { category_ids: props.subcategories.join(",") }),
        ...(props.music_genre_tags.length > 0 && { genre_musics: props.music_genre_tags.join(",") }),
        ...(props.languages.length > 0 && { language_ids: props.languages.join(",") }),
        ...(props.instruments && props.instruments.length > 0 && { instruments_ids: props.instruments.join(",") })
      })

      const response = await api.get<{ results: MusicProject[]; count?: number; next?: string | null }>(
        `/musician/projects/short?${params.toString()}`
      )

      if (append) {
        setMusicProject(prev => [...prev, ...response.data.results])
      } else {
        setMusicProject(response.data.results)
      }

      setHasMore(response.data.next !== null && response.data.results.length === pageSize)
      setCurrentPage(page)
    } catch (error) {
      console.error(error)
    } finally {
      setLoadingMusicProject(false)
      setLoadingMore(false)
    }
  }

  const loadNextPage = () => {
    if (!loadingMore && hasMore) {
      handleMusician(currentPage + 1, true)
    }
  }

  const getLanguages = async () => {
    try {
      const response = await api.get<{ results: Languages[] }>(
        '/languages/'
      )
      setLanguages(response.data.results)
    } catch (error) {
      console.error(error)
    }
  }

  const getMusicalGenTag = async () => {
    try {
      const response = await api.get<{ results: MusicalGenreTag[] }>(
        '/musical-genres/'
      )
      setGenders(response.data.results)
    } catch (error) {
      console.error(error)
    }
  }

  const getInstrumentsTag = async () => {
    try {
      const response = await api.get<InstrumentsTag[]>(
        '/custom-instruments/'
      )
      console.log({ response })
      setInstruments(response.data)
    } catch (error) {
      console.error(error)
    }
  }

  const getCategoriesTag = async () => {
    try {
      const response = await api.get<{ results: CategoriesTag[] }>(
        '/custom-categories/'
      )
      setCategories(response.data.results)
    } catch (error) {
      console.error(error)
    }
  }

  useEffect(() => {
    getLanguages()
    getMusicalGenTag()
    getInstrumentsTag()
    getCategoriesTag()
  }, [])

  useEffect(() => {
    setCurrentPage(1)
    setHasMore(true)
    handleMusician(1, false)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    JSON.stringify(props.categories),
    JSON.stringify(props.subcategories),
    JSON.stringify(props.serviceCategories),
    JSON.stringify(props.languages),
    JSON.stringify(props.music_genre_tags),
    JSON.stringify(props.instruments),
    props.orderId
  ])

  return {
    loadingMusicProject,
    loadingMore,
    musicProject,
    genders,
    languages,
    instruments,
    categories,
    currentPage,
    hasMore,
    loadNextPage
  }
}

export default useMusicians
