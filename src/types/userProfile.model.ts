import { AccountTypes } from '@/enums/accountTypes.enum'
import { UserActions } from '@/enums/userActions.enum'
import { MusicProject } from './musicProject.model'

export interface ICategory {
  id: number
  name: string
  display_name: string
}

export interface IItems {
  id: number
  name: string
  display_name: string
}

export interface IDemografy {
  id: number
  name: string
  other: boolean
}

export interface IListDemografyProfile {
  id: number
  demografy: IDemografy
  is_other: boolean
  other_name: string
  profile: unknown
}

export interface IKeyDates {
  id: number
  name: string
  other: boolean
}

export interface IKeyDatesProfile {
  id: number
  key_dates: IKeyDates
  is_other: boolean
  other_name: string
  profile: unknown
}

export const TYPES_CONTRACTING_MODALY = [
  {
    label: 'One-off (único evento)',
    value: 'ones'
  },
  {
    label: 'Suscripción mensual',
    value: 'mensual_supscription'
  },
  {
    label: 'Paquete trimestrales',
    value: 'quarterly'
  },
  {
    label: 'Paquetes anuales',
    value: 'annual'
  }
]

export const TYPES_FRECUENCY_CHOICES = [
  {
    label: 'Unico (one-shot)',
    value: 'ones'
  },
  {
    label: 'Mensual',
    value: 'mensual'
  },
  {
    label: 'Trimestral',
    value: 'quarterly'
  },
  {
    label: 'Semestral',
    value: 'biannual'
  },
  {
    label: 'Anual',
    value: 'anual'
  }
]

export interface GenderInfo {
  id: number
  name: string
}

export interface TalentHunterProfile {
  id?: number
  // Old fields (backward compatibility)
  id_referral_source?: number
  id_services?: number[]
  id_client_type?: number
  id_client_detail?: number
  difficult_client?: { id: number; custom_description: string }[]
  // New fields
  brand_name?: string
  logo?: string | null
  background?: string | null
  industry_l1?: string
  industry_l2?: string
  industry_l3?: string
  org_size?: string
  has_physical_locations?: boolean
  locations?: Array<{
    country: string
    state_province: string
    city: string
    municipality: string
    address: string
    location_type: string
    other_type?: string
  }>
  audiences?: Array<{
    name: string
    audience_type: string
    age_range: string
    context: string
    traits: string[]
  }>
  dna_tags?: Array<{ tag: string }>
  hard_constraints?: Array<{ constraint: string }>
  forbidden_music_genres_text?: string
  high_season_months?: string
  low_season_months?: string
  budget_final_approver?: string
  departments?: Array<{
    department_type: string
    other_name?: string
    other_description?: string
    planning_horizon: string
    investment_focus: string[]
    budget_min: string
    budget_max: string
    budget_rule: string
    activities: string[]
    contacts: Array<{
      name: string
      title: string
      email: string
      phone: string
    }>
  }>
}

export interface UserProfile {
  id: string | number
  email: string
  username: string
  lastLoginAt: string
  verifiedAt: string
  isEnabled: boolean
  isAvailable: boolean
  createdAt: string
  updatedAt: string
  name: string
  country: number
  timezone: string
  birthdate: string
  gender: string | number
  _gender?: GenderInfo
  phone: string
  howDidYouHearAboutUs: string
  accountType: AccountTypes
  permissions?: string[]
  language: number
  verified: boolean
  admin_verified?: boolean
  // Backend adds musician projects to the user payload
  music_project?: MusicProject[]
  // Campos del talent hunter
  role_company?: string
  category?: ICategory
  subcategories: IItems[]
  contracting_modalty?: 'ones' | 'mensual_supscription' | 'quarterly' | 'annual'
  address?: string
  city?: string
  frecuency?: 'ones' | 'mensual' | 'quarterly' | 'biannual' | 'annual'
  talent_hunter_profile?: TalentHunterProfile | null
}

export interface ViewActionsPermissions {
  [UserActions.create]?: string[]
  [UserActions.read]?: string[]
  [UserActions.update]?: string[]
  [UserActions.delete]?: string[]
  [UserActions.download]?: string[]
  [UserActions.send]?: string[]
  [UserActions.upload]?: string[]
}