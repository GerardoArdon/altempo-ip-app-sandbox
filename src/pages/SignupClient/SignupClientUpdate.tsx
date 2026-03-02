/* eslint-disable react-hooks/exhaustive-deps */
import { CommonPageProps, StepsProps } from '@/types'
import {
  EventDetailsClient,
  EventTypeClient,
  SiteLogisticEvent,
  SpecificProfiles
} from './components'
import useSignupClientHook2 from './hooks/useSignupClientHook2'
import { PurchaseOrderTypes } from '@/enums/purchaseOrderTypes.enum'
import { usePurchaseOrderType } from '@/store/routeStore'
import React, { useCallback, useEffect, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { useDynamicUrlHome } from '@/utils/helpers'
import useOrder from '../Order/hooks/useOrder'
import { Loader } from '@/components'

const EventTypeClientStep: React.FC<StepsProps> = React.memo(
  ({ formik, next, prev, totalSteps }) => (
    <EventTypeClient
      totalSteps={totalSteps}
      formik={formik}
      next={next}
      prev={prev}
    />
  )
)

const EventDetailsClientStep: React.FC<StepsProps> = ({
  formik,
  next,
  prev,
  totalSteps,
  dataOrder
}) => (
  <EventDetailsClient
    totalSteps={totalSteps}
    formik={formik}
    next={next}
    prev={prev}
    dataOrder={dataOrder}
  />
)

const SiteLogisticEventStep: React.FC<StepsProps> = ({
  loading,
  formik,
  next,
  prev,
  totalSteps,
  showMsgSuccessfully,
  infoOrderCreated,
  dataOrder
}) => (
  <SiteLogisticEvent
    loading={loading}
    totalSteps={totalSteps}
    formik={formik}
    next={next}
    prev={prev}
    showMsgSuccessfully={showMsgSuccessfully}
    infoOrderCreated={infoOrderCreated}
    dataOrder={dataOrder}
  />
)

const SpecificProfilesStep: React.FC<StepsProps> = ({
  formik,
  next,
  prev,
  totalSteps
}) => (
  <SpecificProfiles
    totalSteps={totalSteps}
    formik={formik}
    next={next}
    prev={() => {
      prev()
      localStorage.setItem('formDataServicios', '{}')
      localStorage.setItem('services', '[]')
    }}
  />
)

const SignupClient: React.FC<CommonPageProps> = () => {
  const navigate = useNavigate()
  const homeUrl = useDynamicUrlHome()
  const { currentOrderType, setCurrentOrderType } = usePurchaseOrderType()
  const {dataOrder, loading: loadingOrder} = useOrder()

  
  let purchaseType = currentOrderType

  if (dataOrder?.path) {
    purchaseType = dataOrder.path
  }

  const stepComponents: any = useMemo(
    () => ({
      [PurchaseOrderTypes.BAND_ORDER]: {
        0: (props: StepsProps) => <SpecificProfilesStep {...props} />,
        1: (props: StepsProps) => <SiteLogisticEventStep {...props} />
      },
      [PurchaseOrderTypes.BLANK_ORDER]: {
        0: (props: StepsProps) => <EventTypeClientStep {...props} />,
        1: (props: StepsProps) => <EventDetailsClientStep {...props} />,
        2: (props: StepsProps) => <SiteLogisticEventStep {...props} />
      },
      [PurchaseOrderTypes.TEMPLATE_ORDER]: {
        0: (props: StepsProps) => <SiteLogisticEventStep {...props} />
      },
      [PurchaseOrderTypes.ARTIST_ORDER]: {
        0: (props: StepsProps) => <EventDetailsClientStep {...props} />,
        1: (props: StepsProps) => <SiteLogisticEventStep {...props} />
      },
      [PurchaseOrderTypes.EQUIPMENTSOUND]: {
        0: (props: StepsProps) => <SiteLogisticEventStep {...props} />
      }
    }),
    [dataOrder]
  )

  const getStepLength = (purchaseType: PurchaseOrderTypes) => {
    return Object.keys(
      stepComponents[purchaseType as keyof typeof stepComponents]
    ).length
  }

  const totalSteps = getStepLength(purchaseType)

  const {
    loading,
    formik,
    step,
    showMsgSuccessfully,
    infoOrderCreated,
    next,
    prev
  } = useSignupClientHook2(totalSteps, true)

  const memoizedNext = useCallback(next, [next])
  const memoizedPrev = useCallback(prev, [prev])
  const mainNavigate = () => navigate(homeUrl)

  // asignacion de valores
  useEffect(() => {
    if (dataOrder) {
      purchaseType = dataOrder.path
      setCurrentOrderType(dataOrder.path)
      // base
      formik.setFieldValue('modality', dataOrder.modality.id)
      formik.setFieldValue('event_city', dataOrder.event_city)
      formik.setFieldValue('event_address', dataOrder.event_address)
      formik.setFieldValue('latitude', dataOrder.latitude)
      formik.setFieldValue('longitude', dataOrder.longitude)
      formik.setFieldValue('venue_type', dataOrder.venue_type)
      formik.setFieldValue('sound_setup', dataOrder.sound_setup)
      formik.setFieldValue('estimated_capacity', dataOrder.estimated_capacity)
      formik.setFieldValue('visit', {
        visit_time: dataOrder.visit.visit_time,
        visit_date: new Date(dataOrder.visit.visit_date)
      })
      formik.setFieldValue('sound_restriction', dataOrder.sound_restriction)
      formik.setFieldValue('event_date', new Date(dataOrder.event_date))
      formik.setFieldValue('event_duration', dataOrder.event_duration)
      formik.setFieldValue('custom_duration', dataOrder.custom_duration)
      if (dataOrder.referral_source) {
        formik.setFieldValue('referral_source', dataOrder.referral_source.id)
      } 
      formik.setFieldValue('additional_comments', dataOrder.additional_comments)
      formik.setFieldValue('min_budget', dataOrder.min_budget)
      formik.setFieldValue('max_budget', dataOrder.max_budget)
      // purchase order schema
      if (dataOrder.event_type) {
        formik.setFieldValue('event_type', dataOrder.event_type.id)
      }
      formik.setFieldValue('event_type_custom_message', dataOrder.event_type_custom_message)
      if (dataOrder.event_goal) {
        formik.setFieldValue('event_goal', dataOrder.event_goal.id)
      }
      formik.setFieldValue('event_goal_custom_message', dataOrder.event_goal_custom_message)
      if (dataOrder.ambiance_type) {
        formik.setFieldValue('ambiance_type', dataOrder.ambiance_type.id)
      }
      formik.setFieldValue('music_genre_tags', dataOrder.music_genre_tags?.map(item => ({
        value: `${item.id}`,
        label: item.name
      })))
      formik.setFieldValue('has_specific_requirements', dataOrder.has_specific_requirements)
      formik.setFieldValue('specific_requirements', dataOrder.specific_requirements)
      formik.setFieldValue('ideasRequirements', dataOrder.ideas_requirements)
      // PurchaseOrderTypes.SOUNDEQUIPMENT
      formik.setFieldValue('data_equipments', dataOrder.list_equipment?.map(item => item.id))
      // PurchaseOrderTypes.BAND_ORDER
      formik.setFieldValue('categories_music_list', dataOrder.categories_music?.map(item => item.id))
      formik.setFieldValue('order_number', dataOrder.order_number)
    }
  }, [dataOrder])

  const commonProps = {
    formik,
    next: memoizedNext,
    prev: () => (step === 0 ? mainNavigate() : memoizedPrev()),
    totalSteps: `${step + 1} de ${totalSteps.toString()}`,
    loading,
    showMsgSuccessfully,
    infoOrderCreated,
    dataOrder
  }

  const renderStep = () => {
    if (!purchaseType) {
      return (
        <div className="text-center p-4">
          <p>
            No se ha especificado un tipo de compra. Por favor, selecciona una
            opción válida para continuar.
          </p>
        </div>
      )
    }

    const currentPurchaseSteps = stepComponents[purchaseType]

    if (!currentPurchaseSteps) {
      return <p>Tipo de compra no soportado.</p>
    }

    // Obtener el componente para el paso actual
    const ComponentToRender = currentPurchaseSteps[step]

    if (!ComponentToRender) {
      return <p>Paso no válido para este tipo de compra.</p>
    }
    // Renderizar el componente pasando todas las props comunes
    return <ComponentToRender key={step} {...commonProps} />
  }

  if (loadingOrder) {
    return (
      <Loader loading />
    )
  }

  return <>{renderStep()}</>
}

export default SignupClient
