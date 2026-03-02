/* eslint-disable react-hooks/exhaustive-deps */
import { useEffect, useState } from 'react'
import { useLocation } from "react-router-dom"
import { api } from '@/services/apiService'
import { InstrumentRef } from '@/types/musicProject.model'
import { PurchaseOrderTypes } from '@/enums/purchaseOrderTypes.enum'
import { OrderStatus, OrderStatusType } from '@/enums/orderStatus.enum'

export interface Order {
  id: number
  ideas_requirements?: string
  order_number: string
  category: string
  event_type_custom_message: string
  event_goal_custom_message: string
  status: OrderStatusType
  has_specific_requirements: boolean
  specific_requirements: string
  estimated_age: number
  profile_beneficiary: string | null
  event_city: string
  event_address: string
  latitude: string
  longitude: string
  venue_type: string
  path: PurchaseOrderTypes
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
  list_equipment: any[]
  assings_musicprojects: any[]
  quotations: any[]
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

export interface SpecificService {
  name: string
  display_name: string
  item: unknown
  description: string
  image: string
}

export interface Attribute {
  name: string
  display_name: string
  description: string
  specific_service: SpecificService
  image: string
  min_price: number
  max_price: number
  is_class: boolean
  quantity: number
  currency: string
  is_customization_allowed: boolean
}

export interface MusicianVoiceType {
  name: string
  description: string
}

export interface VocalStyle {
  name: string
  description: string
}

export interface DJType {
  name: string
  description: string
}

export interface CategoryMusic {
  id: number
  name: string
  reference: string
  image: string
  typemusictext: string
  type_input: string
  type_musician: string
  music_genre_tags: any[]
}

export interface OrderItem {
  id: number
  order: Order
  specific_service?: SpecificService
  attribute?: Attribute
  quantity: number
  instruments?: InstrumentRef[]
  musician_voice_type?: MusicianVoiceType
  vocal_style?: VocalStyle
  dj_type?: DJType
  category_music?: CategoryMusic
  quotations?: any[]
}

const useOrder = () => {
  const [dataOrder, setDataOrder] = useState<Order | null>(null)
  const [dataOrderItem, setDataOrderItem] = useState<OrderItem[]>([])
  const [loadingOrderItem, setLoadingOrderItem] = useState<boolean>(true)
  const [loading, setLoading] = useState<boolean>(true)
  const [refreshingStatus, setRefreshingStatus] = useState<boolean>(false)
  const { search } = useLocation()
  const params = new URLSearchParams(search)
  const id = params.get("id")
  const getOrder = async () => {
    try {
      if (id) {
        const response = await api.get<Order>(
          `/orders/${id}`
        )
        setDataOrder(response.data)
        if (response.data.path === 'band') {
          setLoadingOrderItem(true)
          const res = await api.get<{results: OrderItem[]}>(
            `/orderitems/list?order=${response.data.order_number}`
          )
          setDataOrderItem(res.data.results)
        }
      }
    } catch (error) {
      console.error(error)
    }
    setLoading(false)
    setLoadingOrderItem(false)
    setRefreshingStatus(false)
  }

  const cancelOrder = async () => {
    try {
      await api.put(
        `/orders/${id}/status/`, { status: OrderStatus.ORDER_CANCELLED }
      )
      getOrder()
    } catch (error) {
      console.error(error)
    }
  }

  const refreshStatus = async () => {
    if (!id) return
    setRefreshingStatus(true)
    try {
      const response = await api.get<{ status: string }>(`/orders/${id}/status/`)
      const newStatus = response.data.status
      if (dataOrder && newStatus !== dataOrder.status) {
        getOrder() // keeps refreshingStatus=true until getOrder finishes
        return
      }
    } catch (error) {
      console.error(error)
    }
    setRefreshingStatus(false)
  }

  useEffect(() => {
    getOrder()
  }, [])
  return {
    dataOrder,
    dataOrderItem,
    loading,
    loadingOrderItem,
    refreshingStatus,
    cancelOrder,
    refetch: getOrder,
    refreshStatus
  }
}

export default useOrder
