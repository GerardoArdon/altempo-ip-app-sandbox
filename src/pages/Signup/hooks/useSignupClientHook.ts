import { useState } from 'react'
import { useFormik } from 'formik'
import * as yup from 'yup'
import { FormSignupClient, ResultsApiResponse, ToastType } from '@/types'
import { formatDateToYYYYMMDD } from '@/utils/dates'
import { api } from '@/services/apiService'
import { isSuccessStatusCode } from '@/utils/apiUtils'

const formSignupSchema = yup.object().shape({
  birth_date: yup.string().required('La fecha de nacimiento es obligatoria'),
  gender: yup
    .object({
      label: yup.string().required(),
      value: yup.number().required('Selecciona un género válido')
    })
    .required('El género es obligatorio'),
  phone_number: yup
    .string()
    .matches(/^\d+$/, 'Solo números')
    .min(8, 'Debe tener al menos 8 dígitos')
    .notRequired(),
  country: yup
    .object({
      label: yup.string().required(),
      value: yup.number().required('Selecciona un país de residencia válido')
    })
    .required('El país de residencia es obligatorio'),
  referral_source: yup
    .object({
      label: yup.string().required(),
      value: yup.number().required('Selecciona una referencia válida')
    })
    .required('El campo de referencia obligatorio'),
  role: yup.number().required('El rol es obligatorio'),
  client_type: yup.number().required('El tipo de cliente es obligatorio'),
  client_detail: yup.number().required('El detalle del cliente es obligatorio'),
  user_categories: yup
    .array()
    .of(
      yup.object().shape({
        category: yup.number().required('El ID de categoría es obligatorio')
      })
    )
    .min(1, 'Debes seleccionar al menos una categoría'),
  client_onboarding_difficulties: yup
    .array()
    .of(
      yup.object().shape({
        difficulty: yup.number().required('El ID de dificultad es obligatorio')
      })
    )
    .min(1, 'Debes seleccionar al menos una dificultad')
})

const formSignupData: FormSignupClient = {
  birth_date: new Date(),
  gender: null,
  phone_number: '',
  country: null,
  referral_source: null,
  role: -1,
  client_type: -1,
  client_detail: -1,
  user_categories: [],
  client_onboarding_difficulties: []
  // otherTypeUser: '',
  // otherDifficult: '',
}

interface PropsUseSignup {
  totalSteps: number
  showToast?: (message: string, type: ToastType) => void | null
}

const useSignupClientHook = ({ totalSteps, showToast }: PropsUseSignup) => {
  const [formData] = useState<FormSignupClient>(formSignupData)
  const [step, setStep] = useState<number>(0)
  const [isModalOpen, setModalOpen] = useState<boolean>(false)
  const [typeClient, setTypeClient] = useState<string>('')
  const [successFetch, setSuccessFetch] = useState<boolean>(false)
  const [passionClient, setPassionClient] = useState<ResultsApiResponse>({
    name: '',
    display_name: '',
    id: 0,
    image: '',
    instrument_id: ''
  })

  const next = () => setStep((prev) => Math.min(prev + 1, totalSteps))
  const prev = () => setStep((prev) => Math.max(prev - 1, 0))

  const getFirstErrorMessage = (
    errors: Record<string, string[] | string>
  ): string => {
    const firstKey = Object.keys(errors)[0]
    const messages = errors[firstKey]

    if (Array.isArray(messages)) {
      return messages[0]
    }

    return typeof messages === 'string' ? messages : 'An unknown error occurred'
  }

  const formik = useFormik({
    initialValues: formData,
    enableReinitialize: true,
    validateOnChange: true,
    validateOnMount: true,
    validationSchema: formSignupSchema,
    onSubmit: async (values: FormSignupClient) => {
      try {
        const bodyData = {
          ...values,
          birth_date: formatDateToYYYYMMDD(values.birth_date),
          gender: values.gender?.value,
          country: values.country?.value,
          referral_source: values.referral_source?.value
        }
        const response = await api.post('/users/profile', bodyData)

        if (isSuccessStatusCode(response?.status)) {
          setSuccessFetch(true)
          return
        } else {
          setSuccessFetch(false)
          showToast?.('Error al crear usuario, intentalo de nuevo', 'error')
        }
      } catch (err: any) {
        const errorData = err.response?.data
        const errorMessage = getFirstErrorMessage(
          errorData as Record<string, string[] | string>
        )
        showToast?.(errorMessage, 'error')
      }
    }
  })

  return {
    formik,
    step,
    passionClient,
    typeClient,
    successFetch,
    isModalOpen,
    setModalOpen,
    setTypeClient,
    setPassionClient,
    next,
    prev,
    setStep
  }
}

export default useSignupClientHook
