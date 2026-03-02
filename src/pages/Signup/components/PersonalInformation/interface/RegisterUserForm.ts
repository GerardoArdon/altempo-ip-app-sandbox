export interface RegisterUserForm {
  name: string
  username: string
  email: string
  password1: string
  password2: string
  country: { value: string; label: string }
  gender: { value: string; label: string }
  phone_number?: string
  birth_date?: Date | string
  referral_source?: { value: string; label: string }
}
