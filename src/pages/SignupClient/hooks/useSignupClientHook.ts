import { useEffect, useState } from 'react'
import { useFormik } from 'formik'
import * as yup from 'yup'
import { FormPurchaseOrder } from '@/types'
import { HOURS_EVENT } from '../components/SiteLogisticEvent/enums'
import { api } from '@/services/apiService'
import { isSuccessStatusCode } from '@/utils/apiUtils'
import { formatDateToYYYYMMDD } from '@/utils/dates'
import { PurchaseOrderTypes } from '@/enums/purchaseOrderTypes.enum'

const formPurchaseOrderSchema = yup.object().shape({
  event_type: yup
    .number()
    .required('Selecciona un tipo de evento es obligatorio'),

  event_type_custom_message: yup.string().when('event_type', {
    is: 17,
    then: (schema) =>
      schema.required(
        'Este campo es obligatorio para el tipo de evento seleccionado'
      ),
    otherwise: (schema) => schema.notRequired()
  }),

  event_goal: yup
    .number()
    .required('Selecciona el objetivo del evento es obligatorio'),

  event_goal_custom_message: yup.string().when('event_goal', {
    is: 1000,
    then: (schema) =>
      schema.required(
        'Este campo es obligatorio para el tipo de evento seleccionado'
      ),
    otherwise: (schema) => schema.notRequired()
  }),

  ambiance_type: yup
    .number()
    .required('Selecciona un tipo de ambiente es obligatorio'),

  music_genre_tags: yup
    .array()
    .of(
      yup.object({
        value: yup
          .number()
          .transform((__, originalVal) => Number(originalVal))
          .required('El valor es obligatorio'),
        label: yup
          .string()
          .transform((_, originalVal) => {
            try {
              return JSON.parse(originalVal)
            } catch {
              return originalVal
            }
          })
          .required('El label es obligatorio')
      })
    )
    .min(1, 'Debes seleccionar al menos un género musical')
    .required('Este campo es obligatorio'),

  has_specific_requirements: yup.boolean().required(),

  specific_requirements: yup.string().when('has_specific_requirements', {
    is: true,
    then: (schema) =>
      schema.required(
        'Este campo es obligatorio si tienes requerimientos específicos'
      ),
    otherwise: (schema) => schema.notRequired()
  }),

  modality: yup.number().required('Selecciona una modalidad es obligatorio'),

  event_city: yup.string().required('La ciudad del evento es obligatoria'),

  event_address: yup
    .string()
    .required('La dirección del evento es obligatoria'),

  latitude: yup.number().required('La latitud es obligatoria'),

  longitude: yup.number().required('La longitud es obligatoria'),

  venue_type: yup.string().required('El tipo de lugar es obligatorio'),

  sound_setup: yup.string().required('El tipo de sonido es obligatorio'),

  estimated_capacity: yup
    .string()
    .required('La capacidad estimada es obligatoria'),

  visit: yup.object().shape({
    visit_date: yup.string().required('La fecha de visita es obligatoria'),
    visit_time: yup.string().notRequired()
  }),

  sound_restriction: yup.boolean().required(),

  event_date: yup.string().required('La fecha del evento es obligatoria'),

  event_duration: yup
    .string()
    .required('La duración del evento es obligatoria'),

  custom_duration: yup.string().when('event_duration', {
    is: HOURS_EVENT.custom,
    then: (schema) =>
      schema.required(
        'Este campo es obligatorio si el evento durará mas de 4 hrs.'
      ),
    otherwise: (schema) => schema.notRequired()
  }),

  referral_source: yup
    .number()
    .required('La fuente de referencia es obligatoria'),

  additional_comments: yup.string().notRequired()
})

const formPurchaseOrderData: FormPurchaseOrder = {
  event_type: 0,
  event_type_custom_message: '',
  event_goal: 0,
  event_goal_custom_message: '',
  ambiance_type: 0,
  music_genre_tags: [],
  has_specific_requirements: false,
  specific_requirements: '',
  modality: 0,
  event_city: '',
  event_address: '',
  latitude: 0,
  longitude: 0,
  venue_type: '',
  sound_setup: '',
  estimated_capacity: '',
  visit: {
    visit_date: null,
    visit_time: null
  },
  sound_restriction: false,
  event_date: null,
  event_duration: '',
  custom_duration: null,
  referral_source: 0,
  additional_comments: '',
  path: PurchaseOrderTypes.BLANK_ORDER,
  estimated_age: 29,
  profile_beneficiary: 51,
  ideasRequirements: ''
}
export interface InfoUser {
  id: number
  role: Role
  client_type: number
  client_detail: any
  custom_client_detail: any
  country: number
  birth_date: string
  gender: number
  phone_number: string
  referral_source: number
}

interface Role {
  id: number
  name: string
  display_name: string
  image: string
}

const useSignupClientHook2 = (totalSteps: number) => {
  const [loading, setLoading] = useState<boolean>(false)
  const [showMsgSuccessfully, setShowMsgSuccessfully] = useState<boolean>(false)
  const [formData] = useState<FormPurchaseOrder>(formPurchaseOrderData)
  const [step, setStep] = useState<number>(0)
  const [typeClient, setTypeClient] = useState<string>('')
  const [passionClient, setPassionClient] = useState<InfoUser | null>(null)

  const next = () => setStep((prev) => Math.min(prev + 1, totalSteps))
  const prev = () => setStep((prev) => Math.max(prev - 1, 0))

  const getDataRight = async () => {
    const response = await api.get<InfoUser>('/me/profile/')
    if (response.status !== 200) return
    setPassionClient(response.data)
  }

  interface PropsService {
    name: string
    id: number
  }

  const formik = useFormik({
    initialValues: formData,
    enableReinitialize: true,
    validateOnChange: true,
    validateOnMount: true,
    validationSchema: formPurchaseOrderSchema,
    onSubmit: async (values) => {
      setLoading(true)
      const localStorageValues = localStorage.getItem('formDataServicios')
      const servicesData = localStorage.getItem('services')
      const formValues = JSON.parse(localStorageValues ?? '{}')
      const services = JSON.parse(servicesData ?? '[]')

      const resultArray: any[] = []

      services.forEach((service: PropsService) => {
        const data = formValues[service.name]
        const formattedData: any = {
          specific_service: service.id
        }

        if (data) {
          Object.entries(data).forEach(([key, value]) => {
            if (Array.isArray(value)) {
              // Array de objs {label, value}
              formattedData[key] = value.map((item: any) => Number(item.value))
            } else if (
              typeof value === 'object' &&
              value !== null &&
              'value' in value
            ) {
              // Obj {label, value}
              formattedData[key] = Number(value.value)
            } else {
              // Valor simple
              formattedData[key] = isNaN(Number(value)) ? value : Number(value)
            }
          })
        }

        const keys = Object.keys(formattedData)
        if (keys.length > 1) {
          resultArray.push(formattedData)
        }
      })

      const bodyRequest = {
        ...values,
        visit: {
          visit_date: values.visit.visit_date
            ? formatDateToYYYYMMDD(values.visit.visit_date)
            : '',
          visit_time: values.visit.visit_time ?? '12:00:01.000000'
        },
        music_genre_tags: values.music_genre_tags.map(
          (item: any) => item.value
        ),
        event_date: formatDateToYYYYMMDD(values.event_date ?? new Date())
      }

      try {
        const response = await api.post('/orders/', bodyRequest)
        if (isSuccessStatusCode(response.status)) {
          localStorage.removeItem('formDataServicios')
          localStorage.removeItem('services')
          setShowMsgSuccessfully(true)
        } else {
          setShowMsgSuccessfully(false)
          console.error('Error al enviar la solicitud:', response)
        }
      } catch (error) {
        setShowMsgSuccessfully(false)
        console.error('Error al enviar la solicitud:', error)
      } finally {
        setLoading(false)
      }
    }
  })

  useEffect(() => {
    getDataRight()
  }, [])

  return {
    loading,
    showMsgSuccessfully,
    formik,
    step,
    passionClient,
    typeClient,
    setTypeClient,
    next,
    prev
  }
}

export default useSignupClientHook2
