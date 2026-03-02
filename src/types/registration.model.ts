/**
 * Registration payload interfaces for different user types
 */

export interface DifficultClient {
  id: number
  custom_description: string
}

export interface MusicianRegistrationPayload {
  name: string
  username: string
  email: string
  password1: string
  password2: string
  gender: number
  phone_number: string
  birth_date: string // YYYY-MM-DD format
  id_country: number
  id_referral_source: number
  id_services: number[]
  language_code?: string // Optional 2-letter uppercase language code (EN, ES)
}

export interface TalentHunterRegistrationPayload {
  name: string
  username: string
  email: string
  password1: string
  password2: string
  gender: number
  phone_number: string
  birth_date: string // YYYY-MM-DD format
  id_services: number[]
  id_role: number
  id_country: number
  id_referral_source: number
  id_client_type: number
  id_client_detail: number
  difficult_client: DifficultClient[]
  language_code?: string // Optional 2-letter uppercase language code (EN, ES)
}

export interface StudentRegistrationPayload {
  name: string
  username: string
  email: string
  password1: string
  password2: string
  id_role: number
  gender: number
  phone_number: string
  birth_date: string // YYYY-MM-DD format
  id_country: number
  id_referral_source: number
  id_client_type: number
  id_client_detail: number
  id_services: number[]
  language_code?: string // Optional 2-letter uppercase language code (EN, ES)
}
export interface RegistrationResponse {
  access: string
  pending_invitations?: any[]
  user?: any
}

export interface WishlistRegistrationResponse {
  user: any
  wishlisted: boolean
  detail: string
  access: string
}