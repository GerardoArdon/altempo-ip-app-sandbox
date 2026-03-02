import { useCallback, useMemo } from 'react'
import { CommonPageProps } from '@/types'
import useSignupClientHook from './hooks/useSignupClientHook'

import {
  PassionClientCard
} from './components'
import { AlertModal } from '@/components/Modals'
import { useNavigate } from 'react-router-dom'
import { StepOne, StepThree, StepTwo, StepZero, StepFour, StepFive } from './steps'

const SignupClient: React.FC<CommonPageProps> = () => {
  const navigate = useNavigate()
  const totalSteps = 5
  const {
    formik,
    passionClient,
    typeClient,
    step,
    isModalOpen,
    successFetch,
    setModalOpen,
    next,
    prev,
    setStep,
    setPassionClient,
    setTypeClient
  } = useSignupClientHook({ totalSteps })

  const onCloseModal = () => setModalOpen(false)

  const onAcceptModal = () => {
    setStep(0)
    formik.resetForm()
  }

  const onGoToLogin = () => {
    navigate('/signin')
  }

  const PassionClientMemoized = useMemo(() => {
    return (
      <PassionClientCard
        passionClient={passionClient}
        setModalOpen={setModalOpen}
      />
    )
  }, [passionClient, setModalOpen])

  const onBackLogin = useCallback(() => {
    setModalOpen(true)
  }, [setModalOpen])

  const role = formik.values.role

  const steps = useMemo(() => {
    const baseSteps = [
      <StepZero
        key="step-0"
        formik={formik}
        next={next}
        prev={onBackLogin}
        setPassionClient={setPassionClient}
      />
    ]

    if (role === 1) {
      return [
        ...baseSteps,
        <StepFour
          currentStep={step}
          key="step-1"
          formik={formik}
          next={next}
          prev={prev}
          totalSteps={"2"}
          title={"¿Qué tipos de servicios buscas ofrecer como músico?"}
          subtitle={"Selecciona la opción que más te parezca para poder continuar."}
        />,
        <StepFive
          currentStep={step}
          key="step-2"
          formik={formik}
          next={next}
          prev={prev}
          typeClient={typeClient}
          totalSteps={"2"}
          rightChildComponent={PassionClientMemoized}
          successFetch={successFetch}
        />
      ]
    }

    if (role === 2) {
      return [
        ...baseSteps,
        <StepOne
          currentStep={step}
          key="step-1"
          formik={formik}
          next={next}
          prev={prev}
          totalSteps={'3'}
          setTypeClient={setTypeClient}
        />,
        <StepTwo
          currentStep={step}
          key="step-2"
          formik={formik}
          next={next}
          prev={prev}
          totalSteps={'3'}
          rightChildComponent={PassionClientMemoized}
          typeClient={typeClient}
        />,
        <StepFive
          currentStep={step}
          key="step-5"
          formik={formik}
          next={next}
          prev={prev}
          typeClient={typeClient}
          totalSteps={'3'}
          rightChildComponent={PassionClientMemoized}
          successFetch={successFetch}

        />
      ]
    }

    return [
      ...baseSteps,
      <StepOne
        key="step-1"
        formik={formik}
        next={next}
        prev={prev}
        totalSteps={totalSteps.toString()}
        setTypeClient={setTypeClient}
      />,
      <StepTwo
        key="step-2"
        formik={formik}
        next={next}
        prev={prev}
        totalSteps={totalSteps.toString()}
        rightChildComponent={PassionClientMemoized}
        typeClient={typeClient}
      />,
      <StepThree
        key="step-3"
        formik={formik}
        next={next}
        prev={prev}
        typeClient={typeClient}
        totalSteps={totalSteps.toString()}
        rightChildComponent={PassionClientMemoized}
      />,
      <StepFour
        key="step-4"
        formik={formik}
        next={next}
        prev={prev}
        totalSteps={totalSteps.toString()}
        title={"¿Qué tipo de servicios buscas contratar?"}
        subtitle={"Selecciona la opción que más te parezca para poder continuar"}
      />,
      <StepFive
        key="step-5"
        formik={formik}
        next={next}
        prev={prev}
        typeClient={typeClient}
        totalSteps={totalSteps.toString()}
        rightChildComponent={PassionClientMemoized}
        successFetch={successFetch}

      />
    ]
    // eslint-disable-next-line max-len
  }, [formik, next, onBackLogin, setPassionClient, role, prev, setTypeClient, PassionClientMemoized, typeClient, successFetch, step])

  const renderStep = () => {
    return steps[step] || <></>
  }

  return (
    <>
      <AlertModal
        isOpen={isModalOpen}
        onClose={onCloseModal}
        onAccept={step === 0 ? onGoToLogin : onAcceptModal}
        title="Cancelar registro"
        subtitle={
          step === 0
            ? 'Al continuar, regresaras a nuestro homepage y perderás el progreso que llevas en el registro de tu cuenta. ¿Quieres continuar con esta acción?'
            : 'Al cambiar de selección, perderás el progreso que llevas en el registro de tu cuenta. ¿Quieres continuar con esta acción?'
        }
      />
      {renderStep()}
    </>
  )
}

export default SignupClient
