import { useEffect, useState } from 'react'
import { toast } from 'sonner'

import Instrument1 from '@assets/icons/instrument-music-1.svg?react'
import Instrument2 from '@assets/icons/instrument-music-2.svg?react'
import Instrument3 from '@assets/icons/instrument-music-3.svg?react'
import CustomBandsImg from '@assets/images/custom-band.png'

import DuosImg from '@assets/images/duos.png'
import SolistaImg from '@assets/images/solista.png'
import SpecficImg from '@assets/images/specifics.jpg'
import EquipmentSound from '@assets/images/equipo-sonido.jpg'
import BandsImg from '@assets/images/bands.png'
import { api } from '@/services/apiService'
import { labelStatusOrder } from '@/enums/orderStatus.enum'

type CategoryPath = 'onlyMusic' | 'onlyEquipment' | 'complete' | 'complementary' | string;
type DocCategoryOrder = Record<CategoryPath, string>;

export const labelPathOrder = (path: CategoryPath): string => {
  const doc: DocCategoryOrder = {
    onlyMusic: 'Musico solista',
    onlyEquipment: 'Solo equipo tecnico y logistico',
    complete: 'Ambiente Completa',
    complementary: 'Compra complementaria'
  }
  return doc[path] ?? 'No definido'
}

export { labelStatusOrder }

export interface IDataSlider {
  id: number
  description: string
  footerText: string
  imgUrl: string
  tag: string
  title: string
}

export interface CategoryMusic {
  id: number
  name: string
  reference: string
  image: string
  music_genre_tags: number[]
  languages: number[]
  topics: number[]
  orderservices: number[]
  instruments: number[]
  type_musician: 'vocalist' | 'instrumentalist' | 'multiinstrumentalist' | 'djproductor'
}

export interface OrderTemplate {
  id: number
  name: string
  idea: string
  description: string
  duration: number
  image: string
  technical_level: string
  logistics: boolean
  personalization: string
  price: number
  featured_tag: string
  cta_label_1: string
  cta_label_2: string
  event_type: number
  modality: number
  ambiance_type: number
  music_genre_tags: number[]
  instruments: number[]
}

export interface OrderBandTemplate {
  id: number
  name: string
  slug: string
  description: any
  created_at: string
  availability_for: any
  manager_name: string
  manager_number: string
  biography: string
  profile_image: string
  years_of_experience: number
  owner: number
  project_type: number
  members: any[]
  music_genre_tags: number[]
  languages: number[]
}

export interface TopicsMusic {
  id: number
  name: string
  individual: boolean
}

const FILTER_MOCK = [
  {
    id: 1,
    name: "Solistas y Dj's",
    active: false
  },
  {
    id: 2,
    name: 'Grupos pequeños',
    active: false
  },
  {
    id: 3,
    name: 'Ensambles temáticos',
    active: true
  },
  {
    id: 4,
    name: 'Bandas Grandes',
    active: false
  },
  {
    id: 5,
    name: 'Orquestas',
    active: false
  }
]
const FILTER_INSTRUMENTS_MOCK = [
  {
    id: 1,
    icon: <Instrument1 />,
    state: true,
    text: 'Ambientación musical'
  },
  {
    id: 2,
    icon: <Instrument2 />,
    state: false,
    text: 'Montaje de equipo'
  },
  {
    id: 3,
    icon: <Instrument3 />,
    state: false,
    text: 'Cover multimedia'
  }
]
const DATA_SOLISTAS_MOCK = [
  {
    id: 1,
    tag: 'Intermedio',
    typeMusic: 'Instrumentista',
    name: 'Jenna Ortega',
    image: SolistaImg
  },
  {
    id: 2,
    tag: 'Intermedio',
    typeMusic: 'Instrumentista',
    name: 'Jenna Ortega',
    image: SolistaImg
  },
  {
    id: 3,
    tag: 'Intermedio',
    typeMusic: 'Instrumentista',
    name: 'Jenna Ortega',
    image: SolistaImg
  },
  {
    id: 4,
    tag: 'Intermedio',
    typeMusic: 'Instrumentista',
    name: 'Jenna Ortega',
    image: SolistaImg
  },
  {
    id: 5,
    tag: 'Intermedio',
    typeMusic: 'Instrumentista',
    name: 'Jenna Ortega',
    image: SolistaImg
  }
]
const DATA_DUOS_MOCK = [
  {
    id: 1,
    tag: 'Intermedio',
    typeMusic: 'Dúo Musical',
    name: 'Jenna Ortega',
    image: DuosImg
  },
  {
    id: 2,
    tag: 'Intermedio',
    typeMusic: 'Trío Armónico',
    name: 'Jenna Ortega',
    image: DuosImg
  },
  {
    id: 3,
    tag: 'Intermedio',
    typeMusic: 'Cuarteto de Voces',
    name: 'Jenna Ortega',
    image: DuosImg
  },
  {
    id: 4,
    tag: 'Intermedio',
    typeMusic: 'Cuarteto instrumental',
    name: 'Jenna Ortega',
    image: DuosImg
  },
  {
    id: 5,
    tag: 'Intermedio',
    typeMusic: 'Quinteto instrumental',
    name: 'Jenna Ortega',
    image: DuosImg
  }
]

const CUSTOM_BANDS_MOCK = [
  {
    id: 1,
    tag: 'Intermedio',
    typeMusic: 'Orquesta Tropical',
    name: 'Jenna Ortega',
    image: CustomBandsImg
  }
  /* {
    id: 2,
    tag: 'Intermedio',
    typeMusic: 'Orquesta de Cámara',
    name: 'Jenna Ortega',
    image: CustomBandsImg
  },
  {
    id: 3,
    tag: 'Intermedio',
    typeMusic: 'Batucada/Percusión',
    name: 'Jenna Ortega',
    image: CustomBandsImg
  } */
]

const SPECIFICS_THEMATIC_MOCK = [
  {
    id: 1,
    tag: 'Intermedio',
    typeMusic: 'Banda Compacta Rock 80s',
    name: 'Jenna Ortega',
    image: SpecficImg
  },
  {
    id: 2,
    tag: 'Intermedio',
    typeMusic: 'Marimbas',
    name: 'Jenna Ortega',
    image: SpecficImg
  },
  {
    id: 3,
    tag: 'Intermedio',
    typeMusic: 'Agrupación Mariachi',
    name: 'Jenna Ortega',
    image: SpecficImg
  },
  {
    id: 4,
    tag: 'Intermedio',
    typeMusic: 'Agrupación Mariachi',
    name: 'Jenna Ortega',
    image: SpecficImg
  },
  {
    id: 5,
    tag: 'Intermedio',
    typeMusic: 'Agrupación Mariachi',
    name: 'Jenna Ortega',
    image: SpecficImg
  }
]
const BIG_BANDS_MOCK = [
  {
    id: 1,
    tag: 'Intermedio',
    typeMusic: 'Orquesta Tropical',
    name: 'Jenna Ortega',
    image: BandsImg
  },
  {
    id: 2,
    tag: 'Intermedio',
    typeMusic: 'Orquesta de Cámara',
    name: 'Jenna Ortega',
    image: BandsImg
  },
  {
    id: 3,
    tag: 'Intermedio',
    typeMusic: 'Batucada/Percusión',
    name: 'Jenna Ortega',
    image: BandsImg
  },
  {
    id: 4,
    tag: 'Intermedio',
    typeMusic: 'Batucada/Percusión',
    name: 'Jenna Ortega',
    image: BandsImg
  },
  {
    id: 5,
    tag: 'Intermedio',
    typeMusic: 'Orquesta de Cámara',
    name: 'Jenna Ortega',
    image: BandsImg
  }
]
const EQUIPMENT_SOUND_MOCK = [
  {
    id: 1,
    tag: 'Intermedio',
    typeMusic: 'Equipo de sonido y montaje',
    name: 'Jenna Ortega',
    image: EquipmentSound
  },
  {
    id: 2,
    tag: 'Intermedio',
    typeMusic: 'Fotográfos',
    name: 'Jenna Ortega',
    image: EquipmentSound
  },
  {
    id: 3,
    tag: 'Intermedio',
    typeMusic: 'Fotográfos',
    name: 'Jenna Ortega',
    image: EquipmentSound
  }
]

export interface OrderServicesType {
  id: number
  name: string
  description: string | null
  image: string
}

export interface Languages {
  id: number
  name: string
}

export interface MusicalGenreTag {
  id: number
  name: string
}

export interface InstrumentsTag {
  id: number
  name: string
}

export interface CategoriesTag {
  id: number
  name: string
  subcategories?: { id: number, name: string }[]
}

export interface Order {
  id: number
  order_number: string
  event_type_custom_message: string
  event_goal_custom_message: string
  status: string
  has_specific_requirements: boolean
  specific_requirements: string
  estimated_age: number
  profile_beneficiary: string | null
  event_city: string
  event_address: string
  latitude: string
  longitude: string
  venue_type: string
  path: string
  sound_setup: string
  estimated_capacity: string
  sound_restriction: boolean
  event_date: string
  event_duration: string
  custom_duration: string | null
  additional_comments: string
  min_budget: number | null
  max_budget: number | null
  order_template: any | null // Si hay estructura, se puede definir
  event_type: EventType
  event_goal: EventGoal
  ambiance_type: AmbianceType
  service_type: any | null // Ajustar si hay estructura
  item: any | null
  collab_type: any | null
  modality: Modality
  visit: Visit
  sound_package: any | null
  referral_source: ReferralSource
  user_profile: UserProfile
  music_genre_tags: MusicGenreTag[]
  list_musicprojects: any[]
  categories_music: any[]
  category: string;
}

export interface EventType {
  id: number
  name: string
  description: string
  allow_custom_message: boolean
  image: string
  sequence: number
}

export interface EventGoal {
  id: number
  name: string
  description: string
  allow_custom_message: boolean
  sequence: number
  customer_lifecycle: CustomerLifecycle
}

export interface CustomerLifecycle {
  id: number
  name: string
  description: string
}

export interface AmbianceType {
  id: number
  name: string
  image: string
}

export interface Modality {
  id: number
  name: string
  display_name: string
}

export interface Visit {
  id: number
  visit_date: string
  visit_time: string
  status: string
}

export interface ReferralSource {
  id: number
  name: string
}

export interface UserProfile {
  id: number
  custom_client_detail: string | null
  birth_date: string | null
  phone_number: string
  status: string
  verified: boolean
  user: User
  role: Role
  client_type: string | null
  client_detail: string | null
  country: Country
  gender: string | null
  referral_source: ReferralSource
}

export interface User {
  id: number
  password: string
  last_login: string
  is_superuser: boolean
  username: string
  email: string
  is_staff: boolean
  is_active: boolean
  date_joined: string
  name: string
  groups: any[]
  user_permissions: any[]
}

export interface Role {
  id: number
  name: string
  display_name: string
  image: string
}

export interface Country {
  id: number
  name: string
  iso_code: string
}

export interface MusicGenreTag {
  id: number
  name: string
}

export interface Equipments {
  id: number
  name: string
  description: string
  inventory: number
  image: string
}

export interface ResponseCountActiveOrders {
  active_orders_count: number;
}

const useStudent = () => {
  const [dataSlider, setDataSlider] = useState<OrderTemplate[] | null>(null)
  const [dataBands/* , setDataBands */] = useState<OrderBandTemplate[] | null>(null)
  const [dataMusicians, setDataMusicians] = useState<OrderTemplate[] | null>(
    null
  )
  const [loadingEquipment, setLoadingEquipment] = useState<boolean>(true)
  const [equipments, setEquipments] = useState<Equipments[]>([])
  const [dataGenMusic /* setDataGenMusic */] = useState<MusicalGenreTag[]>([])
  const [dataOrderServicesType, setDataOrderServicesType] = useState<OrderServicesType[]>([])
  const [loadingOrderServicesType, setLoadingServicesType] = useState<boolean>(true)
  const [dataLanguages, setDataLanguages] = useState<Languages[]>([])
  const [dataTopics, setDataTopics] = useState<TopicsMusic[]>([])
  const [loadingEvents, setLoadingEvents] = useState<boolean>(true)
  const [loadingBands/* , setLoadingBands */] = useState<boolean>(false)
  const [loadingMusicians, setLoadingMusicians] = useState<boolean>(true)
  const [loadingTopics, setLoadingTopics] = useState<boolean>(true)
  const [modalPurchaseOrder, setModalPurchaseOrder] = useState<boolean>(false)
  const [dataOrders, setDataOrders] = useState<Order[]>([])
  const [loaderOrders, setLoaderOrders] = useState<boolean>(true)
  const [countActiveOrders, setActiveCountOrders] = useState<number>(0)
  const [loaderActiveOrders, setLoaderActiveOrders] = useState<boolean>(true)

  const getEquipments = async () => {
    try {
      const response = await api.get<{ results: Equipments[] }>(
        '/equipment/'
      )
      if (response.status === 200 && Array.isArray(response.data?.results)) {
        setEquipments(response.data.results)
      }
    } catch (error) {
      console.error(error)
    }
    setLoadingEquipment(false)
  }

  const getCountActiveOrders = async () => {
    try {
      const response = await api.get<ResponseCountActiveOrders>(
        '/orders/active/count'
      )
      if (response.status !== 200) {
        toast.error('Error al obtener el conteo de órdenes activas')
      } else if (response.data?.active_orders_count !== undefined) {
        setActiveCountOrders(response.data.active_orders_count)
      }
    } catch (error) {
      console.error(error)
      toast.error('Error al obtener el conteo de órdenes activas')
    }
    setLoaderActiveOrders(false)
  }

  const getOrdersTemplate = async () => {
    try {
      setLoadingEvents(true)
      const response = await api.get<{ results: OrderTemplate[] }>(
        '/orders/templates'
      )
      if (response.status === 200) setDataSlider(response?.data?.results)
    } catch (e) {
      console.error(e)
    } finally {
      setLoadingEvents(false)
    }
  }

  const getOrders = async () => {
    try {
      const response = await api.get<{ results: Order[] }>(
        '/orders/active/list'
      )
      if (response.status !== 200) {
        toast.error('Error al obtener las órdenes activas')
      } else if (Array.isArray(response.data?.results)) {
        setDataOrders(response.data.results)
      }
    } catch (error) {
      console.error(error)
      toast.error('Error al obtener las órdenes activas')
    }
    setLoaderOrders(false)
  }

  /* const getOrdersBand = async () => {
    try {
      setLoadingBands(true)
      const response = await api.get<{ results: OrderBandTemplate[] }>(
        '/musician/projects'
      )
      if (response.status === 200) setDataBands(response?.data?.results)
    } catch (e) {
      console.error(e)
    } finally {
      setLoadingBands(false)
    }
  } */

  /* const getMusicalGenTag = async () => {
    try {
      const response = await api.get<{results: MusicalGenreTag[]}>(
        '/musical-genres/'
      )
      setDataGenMusic(response.data.results)
    } catch (error) {
      console.error(error)
    }
  } */

  const getLanguages = async () => {
    try {
      const response = await api.get<{ results: Languages[] }>(
        '/languages/'
      )
      if (response.status === 200 && Array.isArray(response.data?.results)) {
        setDataLanguages(response.data.results)
      }
    } catch (error) {
      console.error(error)
    }
  }

  const getOrderServicesType = async () => {
    try {
      const response = await api.get<{ results: OrderServicesType[] }>(
        '/orders/service-types/'
      )
      if (response.status === 200 && Array.isArray(response.data?.results)) {
        setDataOrderServicesType(response.data.results)
      }
    } catch (error) {
      console.error(error)
    }
    setLoadingServicesType(false)
  }

  const getOrdersMusicians = async () => {
    try {
      setLoadingMusicians(true)
      const response = await api.get<{ results: OrderTemplate[] }>(
        '/auth/musicians'
      )
      if (response.status !== 200) {
        toast.error('Error al obtener los músicos')
      } else {
        setDataMusicians(response?.data?.results)
      }
    } catch (e) {
      console.error(e)
      toast.error('Error al obtener los músicos')
    } finally {
      setLoadingMusicians(false)
    }
  }

  const getTopicsMusic = async () => {
    try {
      const response = await api.get<{ results: TopicsMusic[] }>(
        '/topicsartist'
      )
      if (response.status === 200 && Array.isArray(response.data?.results)) {
        setDataTopics(response.data.results)
      }
    } catch (error) {
      console.error(error)
    }
    setLoadingTopics(false)
  }

  useEffect(() => {
    getCountActiveOrders()
    getOrders()
    // getMusicalGenTag()
    getLanguages()
    getOrderServicesType()
    getTopicsMusic()
    getEquipments()
    getOrdersTemplate()
    // getOrdersBand()
    getOrdersMusicians()
  }, [])

  return {
    dataSlider,
    CUSTOM_BANDS_MOCK,
    dataBands,
    dataMusicians,
    loadingEvents,
    loadingBands,
    loaderOrders,
    loadingMusicians,
    modalPurchaseOrder,
    FILTER_MOCK,
    FILTER_INSTRUMENTS_MOCK,
    DATA_SOLISTAS_MOCK,
    DATA_DUOS_MOCK,
    SPECIFICS_THEMATIC_MOCK,
    BIG_BANDS_MOCK,
    EQUIPMENT_SOUND_MOCK,
    setModalPurchaseOrder,
    loadingTopics,
    dataTopics,
    dataOrderServicesType,
    loadingOrderServicesType,
    dataLanguages,
    dataGenMusic,
    dataOrders,
    equipments,
    loadingEquipment,
    countActiveOrders,
    loaderActiveOrders
  }
}

export default useStudent