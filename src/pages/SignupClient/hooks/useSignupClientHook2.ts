import { useState } from 'react'
import { useFormik } from 'formik'
import * as yup from 'yup'
import {
  FormPurchaseOrder,
  FormPurchaseOrderTemplate,
  FormPurchaseOrderBand,
  BasePurchaseOrder,
  FormPurchaseSoundEquipmentI
} from '@/types'
import { HOURS_EVENT } from '../components/SiteLogisticEvent/enums'
import { api } from '@/services/apiService'
import { isSuccessStatusCode } from '@/utils/apiUtils'
import { formatDateToYYYYMMDD } from '@/utils/dates'
import { PurchaseOrderTypes } from '@/enums/purchaseOrderTypes.enum'
import { usePurchaseOrderType } from '@/store/routeStore'

const basePurchaseOrderSchema = {
  modality: yup.number().required('Selecciona una modalidad es obligatorio'),

  event_city: yup.string().required('La ciudad del evento es obligatoria'),

  event_address: yup
    .string()
    .required('La dirección del evento es obligatoria'),

  latitude: yup.number(),

  longitude: yup.number(),
  
  order_number: yup.string(),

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

  referral_source: yup.number().notRequired(),

  additional_comments: yup.string().notRequired(),
  min_budget: yup.number(),
  max_budget: yup.number()
}

// PurchaseOrderTypes.BLANK_ORDER
const formPurchaseOrderSchema = yup.object().shape({
  ...basePurchaseOrderSchema,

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
    ),
    // .min(1, 'Debes seleccionar al menos un género musical')
    // .required('Este campo es obligatorio'),

  has_specific_requirements: yup.boolean().required(),

  specific_requirements: yup.string().when('has_specific_requirements', {
    is: true,
    then: (schema) =>
      schema.required(
        'Este campo es obligatorio si tienes requerimientos específicos'
      ),
    otherwise: (schema) => schema.notRequired()
  }),

  ideasRequirements: yup.string()
})

// PurchaseOrderTypes.TEMPLATE_ORDER
const formTemplatePurchaseOrderSchema = yup.object().shape({
  ...basePurchaseOrderSchema
})

// PurchaseOrderTypes.SOUNDEQUIPMENT
const formSoundEquipmentPurchaseOrderSchema = yup.object().shape({
  ...basePurchaseOrderSchema,
  data_equipments: yup.array().of(yup.number())
})

// PurchaseOrderTypes.BAND_ORDER
const formBandPurchaseOrderSchema = yup.object().shape({
  ...basePurchaseOrderSchema,
  // referral_source: yup.number().required(),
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

  ideasRequirements: yup.string(),

  categories_music_list: yup.array().of(yup.number())
})

const formBaseData: BasePurchaseOrder = {
  modality: 0,
  event_city: '',
  event_address: '',
  latitude: 14,
  longitude: 14,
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
  referral_source: null,
  additional_comments: '',
  max_budget: 0,
  min_budget: 0,
  path: PurchaseOrderTypes.ARTIST_ORDER,
  estimated_age: 18 // Change this value
}

// BLANK_ORDER
const formPurchaseOrderData: FormPurchaseOrder = {
  ...formBaseData,
  event_type: 0,
  event_type_custom_message: '',
  event_goal: 0,
  event_goal_custom_message: '',
  ambiance_type: 0,
  music_genre_tags: [],
  has_specific_requirements: false,
  specific_requirements: '',
  ideasRequirements: '',
  profile_beneficiary: 51 // Change this value
}

// TEMPLATE_ORDER
const formPurchaseOrderTemplateData: FormPurchaseOrderTemplate = {
  ...formBaseData,
  profile_beneficiary: 51, // Change this value
  order_template: 1
}

// BAND_ORDER
// ***** These values can be modified when all values can be correctly selected *****
const formPurchaseOrderBandData: FormPurchaseOrderBand = {
  ...formBaseData,
  event_type: 6, // Change this value
  event_type_custom_message: '',
  event_goal: 28, // Change this value
  event_goal_custom_message: '',
  ambiance_type: 5, // Change this value
  music_genre_tags: [
    { value: '1', label: 'Rock' }, // Change this value
    { value: '2', label: 'Pop' }, // Change this value
    { value: '3', label: 'Jazz' } // Change this value
  ],
  has_specific_requirements: false,
  specific_requirements: '',
  ideasRequirements: '',
  order_items: [
    {
      specific_service: 9, // Change this value
      musician_voice_type: 4, // Change this value
      vocal_style: 1, // Change this value
      dj_type: 1, // Change this value
      quantity: 1 // Change this value
    }
  ],
  categories_music_list: []
}

// Sound equipment
const formPurchaseOrderSoundEquipmentData: FormPurchaseSoundEquipmentI = {
  ...formBaseData,
  data_equipments: []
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

const useSignupClientHook2 = (totalSteps: number, update?: boolean) => {
  let specificSchema
  let specificDataFormData
  const { currentOrderType } = usePurchaseOrderType()
  const [loading, setLoading] = useState<boolean>(false)
  const [showMsgSuccessfully, setShowMsgSuccessfully] = useState<boolean>(false)
  const [infoOrderCreated, setInfoOrderCreated] = useState<{
    message: string
    order_id: string
  }>({
    message: '',
    order_id: ''
  })

  switch (currentOrderType) {
    case PurchaseOrderTypes.BLANK_ORDER:
      specificSchema = formPurchaseOrderSchema
      specificDataFormData = formPurchaseOrderData
      break
    case PurchaseOrderTypes.TEMPLATE_ORDER:
      specificSchema = formTemplatePurchaseOrderSchema
      specificDataFormData = formPurchaseOrderTemplateData
      break
    case PurchaseOrderTypes.BAND_ORDER || PurchaseOrderTypes.ARTIST_ORDER:
      specificSchema = formBandPurchaseOrderSchema
      specificDataFormData = formPurchaseOrderBandData
      break
    case PurchaseOrderTypes.EQUIPMENTSOUND:
      specificSchema = formSoundEquipmentPurchaseOrderSchema
      specificDataFormData = formPurchaseOrderSoundEquipmentData
      break
    default:
      specificSchema = formPurchaseOrderSchema
      specificDataFormData = formPurchaseOrderData
      break
  }

  const [formData] = useState<
    FormPurchaseOrder | FormPurchaseOrderTemplate | FormPurchaseOrderBand | FormPurchaseSoundEquipmentI
  >(specificDataFormData)
  const [step, setStep] = useState<number>(0)
  const [typeClient, setTypeClient] = useState<string>('')

  const next = () => setStep((prev) => Math.min(prev + 1, totalSteps))
  const prev = () => setStep((prev) => Math.max(prev - 1, 0))

  interface PropsService {
    name: string
    id: number
  }

  const formik = useFormik({
    initialValues: formData,
    enableReinitialize: true,
    validateOnChange: true,
    validateOnMount: true,
    validationSchema: specificSchema,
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
        path: currentOrderType,
        visit: {
          visit_date: values.visit.visit_date
            ? formatDateToYYYYMMDD(values.visit.visit_date)
            : '',
          visit_time: values.visit.visit_time ?? '12:00:01.000000'
        },
        ...('music_genre_tags' in values &&
          Array.isArray((values as any).music_genre_tags) &&
          (values as any).music_genre_tags.length > 0 && {
            music_genre_tags: (values as any).music_genre_tags.map(
              (item: any) => item.value
            )
          }),
        event_date: formatDateToYYYYMMDD(values.event_date ?? new Date())
      }

      try {
        if (update) {
          const response: any = await api.put('/api/ordersupdate/', bodyRequest)
          if (isSuccessStatusCode(response.status)) {
            localStorage.removeItem('formDataServicios')
            localStorage.removeItem('services')
            setShowMsgSuccessfully(true)
            setInfoOrderCreated(response.data)
          } else {
            setShowMsgSuccessfully(false)
            console.error('Error al enviar la solicitud:', response)
          }
        } else {
          const response: any = await api.post('/orders/', bodyRequest)
          if (isSuccessStatusCode(response.status)) {
            localStorage.removeItem('formDataServicios')
            localStorage.removeItem('services')
            setShowMsgSuccessfully(true)
            setInfoOrderCreated(response.data)
          } else {
            setShowMsgSuccessfully(false)
            console.error('Error al enviar la solicitud:', response)
          }
        }
      } catch (error) {
        setShowMsgSuccessfully(false)
        console.error('Error al enviar la solicitud:', error)
      } finally {
        setLoading(false)
      }
    }
  })

  return {
    loading,
    showMsgSuccessfully,
    formik,
    step,
    typeClient,
    infoOrderCreated,
    setTypeClient,
    next,
    prev
  }
}

export default useSignupClientHook2
