import { PurchaseOrderTypes } from '@/enums/purchaseOrderTypes.enum'
import { SelectOption } from './inputProps.model'
import { Order } from '@/pages/Order/hooks/useOrder'

export interface StepsProps {
  currentStep?: number
  loading?: boolean
  showMsgSuccessfully?: boolean
  formik: any
  className?: string
  totalSteps?: string
  executorSelected?: PropsExecutor | null
  rightChildComponent?: React.ReactNode
  typeClient?: string
  successFetch?: boolean
  passionClient?: any
  infoOrderCreated?: {
    message: string
    order_id: string
  }
  next: () => void
  prev: () => void
  setPassionClient?: any
  setTypeClient?: (value: string) => void
  setStep?: (id: number) => void
  setExecutorSelected?: (executor: PropsExecutor | null) => void
  dataOrder?: Order
}

export interface BasePropsApiResponse {
  count: number
  next: any
  status: number
  previous: any
}
export interface PropsApiResponse extends BasePropsApiResponse {
  results: ResultsApiResponse[]
}
export interface PropsApiDynamicForm extends BasePropsApiResponse {
  results: ResultApiFields[]
}
export interface PropsSimpleApiResponse extends BasePropsApiResponse {
  results: ResultsSimpleApiResponse[]
}

export interface PropsApiResponseUserType extends BasePropsApiResponse {
  results: ResultsTypeUserApiResponse[]
}

export interface PropsApiResponseDifficults extends BasePropsApiResponse {
  results: ResultsDifficultsApiResponse[]
}
export interface PropsApiServices extends BasePropsApiResponse {
  results: ResultsTypeServiceApiResponse[]
}
export interface PropsApiExecutor extends BasePropsApiResponse {
  results: PropsExecutor[]
}
export interface ResultsSimpleApiResponse {
  id: number
  name: string
  description: string
}
export type ResultApiFields = Fields[]
export interface Fields {
  id: number
  name: string
  display_name: string
  description: string
  image: string
  extra_fields: ExtraFields
  item: number
}

export interface ExtraFields {
  extra_fields: ExtraField[]
}

export interface ExtraField {
  model: string
  api_url: string
  field_key: string
  field_type: string
  fiel_display_name: string
}

export interface ResultsApiResponse {
  id: number
  name: string
  display_name: string
  image: string
  instrument_id: string
}
export interface ResultsTypeUserApiResponse {
  id: number
  name: string
  type: string
  allows_custom_text: boolean
  image: string
  client_type: number
}
export interface ResultsTypeServiceApiResponse {
  id: number
  name: string
  image: string
  description: string
}

export interface ResultsDifficultsApiResponse {
  id: number
  type: string
  description: string
  role: number
}

export enum AccountClientTypes {
  NATURAL_PERSON = 'NATURAL_PERSON',
  INSTITUTION = 'INSTITUTION'
}

export interface UserCategory {
  category: number
}
export interface OnboardingDifficulty {
  difficulty: number
}

export interface FormSignupClient {
  birth_date: Date
  gender: SelectOption | null
  phone_number: string
  country: SelectOption | null
  referral_source: SelectOption | null
  role: number
  client_type: number
  client_detail: number
  user_categories: UserCategory[]
  client_onboarding_difficulties: OnboardingDifficulty[]
}

export interface OrderInfo {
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
  music_genre_tags: SelectOption[]
  instruments: number[]
}

export interface BasePurchaseOrder {
  modality: number
  event_city: string
  event_address: string
  latitude: number
  longitude: number
  venue_type: string
  sound_setup: string
  estimated_capacity: string
  visit: Visit
  sound_restriction: boolean
  event_date: Date | null
  event_duration: string
  custom_duration: number | null
  referral_source: number | null
  additional_comments: string
  path: PurchaseOrderTypes
  estimated_age: number
  min_budget?: number
  max_budget?: number
}

export interface FormPurchaseOrder extends BasePurchaseOrder {
  event_type: number
  event_type_custom_message: string
  event_goal: number
  event_goal_custom_message: string
  ambiance_type: number
  music_genre_tags: SelectOption[]
  has_specific_requirements: boolean
  specific_requirements: string
  profile_beneficiary: number
  ideasRequirements: string
}

export interface FormPurchaseOrderTemplate extends BasePurchaseOrder {
  order_template: number
  profile_beneficiary: number
}

export interface FormPurchaseSoundEquipmentI extends BasePurchaseOrder {
  data_equipments: number[]
}

export interface FormPurchaseOrderBand extends BasePurchaseOrder {
  event_type: number
  event_type_custom_message: string
  event_goal: number
  event_goal_custom_message: string
  ambiance_type: number
  music_genre_tags: SelectOption[]
  has_specific_requirements: boolean
  specific_requirements: string
  ideasRequirements: string
  order_items: [
    {
      specific_service: number
      musician_voice_type: number
      vocal_style: number
      dj_type: number
      quantity: number
    }
  ]
  categories_music_list: number[]
}

export interface Visit {
  visit_date: Date | null
  visit_time: Date | null
}

export interface AdditionalEquipment {
  equipment: number
  quantity: number
}
export interface PropsExecutor {
  id: number
  name: string
  display_name: string
  description: string
  image: string
  category: number
}
