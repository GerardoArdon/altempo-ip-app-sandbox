import { ToastType } from '@/types'
import { useFormik } from 'formik'
import { isSuccessStatusCode } from '@/utils/apiUtils'
import { RegisterUserForm } from '../interface/RegisterUserForm'
import { formLoginSchema } from '../Schema'
import {
  MusicianRegistrationPayload,
  StudentRegistrationPayload,
  TalentHunterRegistrationPayload
} from '@/types/registration.model'
import AuthApi from '@/services/authServices'
import { getRegistrationLanguageCode } from '@/utils/languageMapper'

const initialData: RegisterUserForm = {
  name: '',
  username: '',
  email: '',
  password1: '',
  password2: '',
  country: { value: '', label: '' },
  gender: { value: '', label: '' },
  phone_number: '',
  birth_date: undefined,
  referral_source: { value: '', label: '' }
}

// Helper to normalize birth_date to YYYY-MM-DD string
const normalizeBirthDate = (date?: Date | string): string => {
  if (!date) return ''
  if (typeof date === 'string') return date
  return date.toISOString().substring(0, 10)
}

const usePersonalInformation = (
  showToast: (message: string, type: ToastType) => void,
  formikStep: {
    values: {
      referral_source: any
      role: number
      client_type: number
      client_onboarding_difficulties: { difficulty: number }[]
      client_detail: number
      user_categories: { category: number }[]
    }
  }
) => {
  const getAllErrorMessages = (
    errors: Record<string, string[] | string>
  ): string[] => {
    const allMessages: string[] = []
    
    Object.keys(errors).forEach(key => {
      const messages = errors[key]
      if (Array.isArray(messages)) {
        allMessages.push(...messages)
      } else if (typeof messages === 'string') {
        allMessages.push(messages)
      }
    })
    
    return allMessages
  }

  const formikLogin = useFormik({
    initialValues: initialData,
    enableReinitialize: true,
    validateOnChange: true,
    validateOnMount: true,
    validationSchema: formLoginSchema,
    onSubmit: async (values, { setStatus }) => {
      try {
        const {
          referral_source,
          role,
          client_type,
          client_detail,
          client_onboarding_difficulties,
          user_categories
        } = formikStep.values

        // Role 1 = Musician, Role 2 = Talent Hunter
        if (role === 1) {
          // Musician Registration
          const musicianPayload: MusicianRegistrationPayload = {
            name: values.name,
            username: values.username,
            email: values.email,
            password1: values.password1,
            password2: values.password2,
            gender: Number(values.gender.value),
            phone_number: values.phone_number || '',
            birth_date: normalizeBirthDate(values.birth_date),
            id_country: Number(values.country.value) || 0,
            id_referral_source: Number(referral_source?.value) || 0,
            id_services: user_categories[0]?.category ? [user_categories[0]?.category] : [],
            language_code: getRegistrationLanguageCode() // Detect browser language (EN or ES only)
          }

          const response = await AuthApi.registerMusician(musicianPayload)

          if (isSuccessStatusCode(response?.status)) {
            setStatus({ success: true })
            return true
          } else {
            // Handle error responses
            if (response?.status === 400 && response?.data) {
              // Check for specific field errors
              const errorData = response.data as unknown as Record<string, string[] | string>
              const errorMessages = getAllErrorMessages(errorData)
              // Show all error messages
              errorMessages.forEach(msg => showToast(msg, 'error'))
            } else if (response?.status === 500) {
              showToast('Error del servidor. Por favor, intenta nuevamente más tarde o contacta al soporte técnico.', 'error')
            } else if (response?.status === 409) {
              showToast('Este correo electrónico o nombre de usuario ya está registrado.', 'error')
            } else {
              showToast('Error al crear la cuenta. Por favor, intenta nuevamente.', 'error')
            }
            setStatus({ success: false })
            return false
          }
        } else if (role === 3) {
          // Talent Hunter Registration
          const talentHunterPayload: TalentHunterRegistrationPayload = {
            name: values.name,
            username: values.username,
            email: values.email,
            password1: values.password1,
            password2: values.password2,
            gender: Number(values.gender.value),
            phone_number: values.phone_number || '',
            birth_date: normalizeBirthDate(values.birth_date),
            id_services: user_categories[0]?.category ? [user_categories[0]?.category] : [],
            id_role: role,
            id_country: Number(values.country.value) || 0,
            id_referral_source: Number(referral_source?.value) || 0,
            id_client_type: client_type || 0,
            id_client_detail: client_detail || 0,
            difficult_client: client_onboarding_difficulties.map((memo) => ({
              id: memo.difficulty,
              custom_description: ''
            })),
            language_code: getRegistrationLanguageCode() // Detect browser language (EN or ES only)
          }

          const response = await AuthApi.registerTalentHunter(talentHunterPayload)

          if (isSuccessStatusCode(response?.status)) {
            setStatus({ success: true })
            return true
          } else {
            // Handle error responses
            if (response?.status === 400 && response?.data) {
              // Check for specific field errors
              const errorData = response.data as unknown as Record<string, string[] | string>
              const errorMessages = getAllErrorMessages(errorData)
              // Show all error messages
              errorMessages.forEach(msg => showToast(msg, 'error'))
            } else if (response?.status === 500) {
              showToast('Error del servidor. Por favor, intenta nuevamente más tarde o contacta al soporte técnico.', 'error')
            } else if (response?.status === 409) {
              showToast('Este correo electrónico o nombre de usuario ya está registrado.', 'error')
            } else {
              showToast('Error al crear la cuenta. Por favor, intenta nuevamente.', 'error')
            }
            setStatus({ success: false })
            return false
          }
        } else if (role === 2) {
          // Student Registration (similar to Musician) 
          const studentPayload: StudentRegistrationPayload = {
            name: values.name,
            username: values.username,
            email: values.email,
            password1: values.password1,
            password2: values.password2,
            id_role: role,
            gender: Number(values.gender.value),
            phone_number: values.phone_number || '',
            birth_date: normalizeBirthDate(values.birth_date),
            id_country: Number(values.country.value) || 0,
            id_referral_source: Number(referral_source?.value) || 0,
            id_client_type: client_type || 0,
            id_client_detail: client_detail || 0,
            id_services: [], // empty array for now, since we are not using this information
            language_code: getRegistrationLanguageCode() // Detect browser language (EN or ES only)
          }
          const response = await AuthApi.registerStudent(studentPayload)
          if (isSuccessStatusCode(response?.status)) {
            setStatus({ success: true })
            return true
          } else {
            // Handle error responses
            if (response?.status === 400 && response?.data) {
              // Check for specific field errors
              const errorData = response.data as unknown as Record<string, string[] | string>
              const errorMessages = getAllErrorMessages(errorData)
              // Show all error messages
              errorMessages.forEach(msg => showToast(msg, 'error'))
            } else if (response?.status === 500) {
              showToast('Error del servidor. Por favor, intenta nuevamente más tarde o contacta al soporte técnico.', 'error')
            } else if (response?.status === 409) {
              showToast('Este correo electrónico o nombre de usuario ya está registrado.', 'error')
            } else {
              showToast('Error al crear la cuenta. Por favor, intenta nuevamente.', 'error')
            }
            setStatus({ success: false })
            return false
          }
        }
      } catch (err: any) {
        console.error('Error during registration:', err)

        // Handle errors from the API calls themselves (network errors, etc.)
        if (err?.response?.status === 400 && err?.response?.data) {
          const errorData = err.response.data as unknown as Record<string, string[] | string>
          const errorMessages = getAllErrorMessages(errorData)
          errorMessages.forEach(msg => showToast(msg, 'error'))
        } else if (err?.response?.status === 500) {
          showToast('Error del servidor. Por favor, intenta nuevamente más tarde o contacta al soporte técnico.', 'error')
        } else if (err?.response?.status === 409) {
          showToast('Este correo electrónico o nombre de usuario ya está registrado.', 'error')
        } else {
          showToast('Error al crear la cuenta. Por favor, intenta nuevamente.', 'error')
        }
        
        setStatus({ success: false })
        return false
      }
    }
  })

  return {
    formikLogin
  }
}

export default usePersonalInformation
