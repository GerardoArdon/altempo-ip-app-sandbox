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
import { useLocation } from "react-router-dom"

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
  totalSteps
}) => (
  <EventDetailsClient
    totalSteps={totalSteps}
    formik={formik}
    next={next}
    prev={prev}
  />
)

const SiteLogisticEventStep: React.FC<StepsProps> = ({
  loading,
  formik,
  next,
  prev,
  totalSteps,
  showMsgSuccessfully,
  infoOrderCreated
}) => (
  <SiteLogisticEvent
    loading={loading}
    totalSteps={totalSteps}
    formik={formik}
    next={next}
    prev={prev}
    showMsgSuccessfully={showMsgSuccessfully}
    infoOrderCreated={infoOrderCreated}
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
  const { search } = useLocation()
  const params = new URLSearchParams(search)
  const path = params.get("path")
  const category = params.getAll("category")
  const event = params.get('event')
  const minBudget = params.get('minbudget')
  const maxBudget = params.get('maxbudget')
  const equipments = params.getAll('equipments')

  const { currentOrderType, setCurrentOrderType } = usePurchaseOrderType()
  
  let purchaseType = currentOrderType

  if (path === 'artist') {
    purchaseType = PurchaseOrderTypes.ARTIST_ORDER
  }

  if (path === 'soundequipment') {
    purchaseType = PurchaseOrderTypes.EQUIPMENTSOUND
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
    []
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
  } = useSignupClientHook2(totalSteps)

  const memoizedNext = useCallback(next, [next])
  const memoizedPrev = useCallback(prev, [prev])
  const mainNavigate = () => navigate(homeUrl)
  useEffect(() => {
    if (category) {
      formik.setFieldValue('categories_music_list', category)
    }
    if (equipments) {
      formik.setFieldValue('data_equipments', equipments)
    }
    if (event) {
      formik.setFieldValue('event_type', parseInt(event))
    }
    if (minBudget) {
      formik.setFieldValue('min_budget', minBudget)
    }
    if (maxBudget) {
      formik.setFieldValue('max_budget', maxBudget)
    }
    if (path === 'artist') {
      purchaseType = PurchaseOrderTypes.ARTIST_ORDER
      setCurrentOrderType(PurchaseOrderTypes.ARTIST_ORDER)
    }

    if (path === 'soundequipment') {
      purchaseType = PurchaseOrderTypes.EQUIPMENTSOUND
      setCurrentOrderType(PurchaseOrderTypes.EQUIPMENTSOUND)
    }
  }, [])

  const commonProps = {
    formik,
    next: memoizedNext,
    prev: () => (step === 0 ? mainNavigate() : memoizedPrev()),
    totalSteps: `${step + 1} de ${totalSteps.toString()}`,
    loading,
    showMsgSuccessfully,
    infoOrderCreated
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

  return <>{renderStep()}</>
}

export default SignupClient
