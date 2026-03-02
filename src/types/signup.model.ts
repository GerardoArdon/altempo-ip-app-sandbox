import { AccountTypes } from '@/enums/accountTypes.enum'
import { MusicianProfileTypes } from '@/enums/musicianAccountTypes.enum'
import { SelectOption } from './inputProps.model'

export interface SignupData {
  accountType: AccountTypes
  email: string
  password: string
  name: string
  country: string
  birthdate: string
  gender: string
  phone: string
  howDidYouHearAboutUs: string
  timezone: string
  musicianType: MusicianProfileTypes
}

export interface NewAccountData {
  name?: string
  email?: string
  password?: string
  confirmPassword?: string
  country?: SelectOption
  birthday?: Date
  gender?: SelectOption
  phone?: string
  howDidYouKnowUs?: SelectOption
}

export interface RequiredFieldsErrors {
  name?: string
  email?: string
  password?: string
  confirmPassword?: string
  country?: string
  birthday?: string
  howDidYouKnowUs?: string
}
