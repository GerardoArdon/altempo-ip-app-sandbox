import { useState, useEffect, useCallback } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { ToastType } from '@/types'
import { SigninAuthenticationSteps } from '@/enums/signinAuthenticationSteps.enum'
import useSigninForm from './useSigninForm'
import useRequestRestorePasswordForm from './useRequestRestorePasswordForm'
import useRestorePasswordForm from './useRestorePasswordForm'
import AuthApi from '@/services/authServices'
import { isSuccessStatusCode } from '@/utils/apiUtils'

type Props = {
  isForRestorePassword?: boolean
  showToast: (message: string, type: ToastType) => void
}

interface ActionResult {
  message: string
  description: string
}

interface VerificationError {
  detail: string
  verified: boolean
  admin_verified: boolean
}

const useSigninAuthenticationProcess = ({
  showToast,
  isForRestorePassword
}: Props) => {
  const [isLoading, setIsLoading] = useState<boolean>(false)
  const [currentSigninAuthStep, setCurrentSigninAuthStep] = useState(
    SigninAuthenticationSteps.SIGNIN
  )
  const [actionResult, setActionResult] = useState<ActionResult>({
    message: '',
    description: ''
  })
  const [verificationError, setVerificationError] = useState<VerificationError | null>(null)

  const navigate = useNavigate()
  const [searchParams] = useSearchParams()

  const {
    signinFields,
    requiredFieldsErrors: signinFieldsErrors,
    onChangeText: onChangeSigninText,
    onChangeRememberMe,
    checkIfHasErrors: checkIfSigninHasErrors,
    resetForm: resetSigninForm
  } = useSigninForm()
  const {
    requestRestoreFields,
    requiredFieldsErrors: requestRestoreFieldsErrors,
    onChangeText: onChangeRequestRestoreText,
    checkIfHasErrors: checkIfRequestRestoreHasErrors,
    resetForm: resetRequestRestoreForm
  } = useRequestRestorePasswordForm()
  const {
    restorePasswordFields,
    requiredFieldsErrors: restorePasswordFieldsErrors,
    onChangeText: onChangeRestorePasswordText,
    checkIfHasErrors: checkIfRestorePasswordHasErrors,
    resetForm: resetRestorePasswordForm
  } = useRestorePasswordForm()

  const handleChangeAuthStep = (step: SigninAuthenticationSteps) => {
    setCurrentSigninAuthStep(step)
  }

  const changeToSigninStep = () => {
    handleChangeAuthStep(SigninAuthenticationSteps.SIGNIN)
  }

  const changeToForgotPasswordStep = () => {
    handleChangeAuthStep(SigninAuthenticationSteps.FORGOT_PASSWORD)
  }

  const changeToResetPasswordStep = useCallback(() => {
    handleChangeAuthStep(SigninAuthenticationSteps.RESET_PASSWORD)
  }, [])

  const onSubmitHandler = async (
    e: React.FormEvent<HTMLFormElement>,
    method: () => Promise<void>
  ): Promise<void> => {
    e.preventDefault()
    setIsLoading(true)

    await method()

    setIsLoading(false)
  }

  const onSubmitSigninForm = (e: React.FormEvent<HTMLFormElement>) =>
    onSubmitHandler(e, async () => {
      const hasErrors = checkIfSigninHasErrors()

      if (!hasErrors) {
        const result = await AuthApi.signin(signinFields)

        if (isSuccessStatusCode(result?.status)) {
          resetSigninForm()
          setVerificationError(null)
        } else if (result?.status === 403) {
          // Manejo de error 403: Usuario no verificado o sin verificación administrativa
          const errorData = result?.data as any
          setVerificationError({
            detail: errorData?.detail || 'Debes verificar tu correo electrónico y esperar la verificación administrativa.',
            verified: errorData?.verified ?? false,
            admin_verified: errorData?.admin_verified ?? false
          })
        } else {
          showToast(
            'Error al iniciar sesión, parece que las credenciales son incorrectas.',
            'error'
          )
        }
      }
    })

  const onRequestRestorePassword = (e: React.FormEvent<HTMLFormElement>) =>
    onSubmitHandler(e, async () => {
      const hasErrors = checkIfRequestRestoreHasErrors()

      if (!hasErrors) {
        const result = await AuthApi.requestPasswordReset(
          requestRestoreFields.email
        )

        if (result && isSuccessStatusCode(result?.status)) {
          showToast(result.data.message, 'info')
          setActionResult({
            message: 'Solicitud de restablecimiento de contraseña enviada',
            description: 'Revisa tu correo electrónico para continuar'
          })
          setCurrentSigninAuthStep(
            SigninAuthenticationSteps.FORGOT_PASSWORD_RESULT
          )
          resetRequestRestoreForm()
        } else {
          showToast(
            'Error al solicitar el restablecimiento de la contraseña.',
            'error'
          )
        }
      }
    })

  const onRestorePassword = (e: React.FormEvent<HTMLFormElement>) =>
    onSubmitHandler(e, async () => {
      const hasErrors = checkIfRestorePasswordHasErrors()

      if (!hasErrors) {
        const queryUid = searchParams.get('uid')
        const queryToken = searchParams.get('token')

        if (queryUid && queryToken) {
          const result = await AuthApi.resetPassword({
            uid: queryUid,
            token: queryToken,
            password: restorePasswordFields.password,
            passwordConfirmation: restorePasswordFields.confirmPassword
          })

          if (result && isSuccessStatusCode(result?.status)) {
            showToast(result.data.message, 'info')
            setActionResult({
              message: 'Contraseña restablecida correctamente',
              description: 'Inicia sesión con tu nueva contraseña'
            })
            setCurrentSigninAuthStep(
              SigninAuthenticationSteps.RESET_PASSWORD_RESULT
            )
            resetRestorePasswordForm()
          } else {
            showToast(
              `Error al restablecer la contraseña, por favor intenta de nuevo. ${result?.message ?? ''
              }`,
              'error'
            )
          }
        }
      }
    })

  const backActionMap: Partial<Record<SigninAuthenticationSteps, () => void>> =
  {
    [SigninAuthenticationSteps.FORGOT_PASSWORD]: changeToSigninStep,
    [SigninAuthenticationSteps.FORGOT_PASSWORD_RESULT]: changeToSigninStep,
    [SigninAuthenticationSteps.RESET_PASSWORD]: changeToForgotPasswordStep,
    [SigninAuthenticationSteps.RESET_PASSWORD_RESULT]:
      changeToForgotPasswordStep
  }

  const getCurrentBackAction = () => backActionMap[currentSigninAuthStep]

  useEffect(() => {
    if (isForRestorePassword) {
      const queryUid = searchParams.get('uid')
      const queryToken = searchParams.get('token')

      if (queryUid && queryToken) {
        changeToResetPasswordStep()
      } else {
        setCurrentSigninAuthStep(
          SigninAuthenticationSteps.RESET_PASSWORD_RESULT
        )
        setActionResult({
          message: 'Error al restablecer la contraseña',
          description: 'No se encontró el token de verificación'
        })
      }
    }
  }, [changeToResetPasswordStep, isForRestorePassword, searchParams])

  return {
    currentSigninAuthStep,
    isLoading,
    actionResult,
    verificationError,
    setVerificationError,
    getCurrentBackAction,
    // Signin form
    signinFormProps: {
      signinFields,
      requiredFieldsErrors: signinFieldsErrors,
      onSubmit: onSubmitSigninForm,
      onChangeText: onChangeSigninText,
      onChangeRememberMe,
      checkIfHasErrors: checkIfSigninHasErrors,
      changeToForgotPasswordStep,
      changeToCreateAccount: () => {
        navigate('/signup')
      }
    },
    // Request restore password form
    requestRestoreFormProps: {
      requestRestoreFields,
      requiredFieldsErrors: requestRestoreFieldsErrors,
      onChangeText: onChangeRequestRestoreText,
      onSubmit: onRequestRestorePassword
    },
    // Restore password form
    restorePasswordFormProps: {
      restorePasswordFields,
      requiredFieldsErrors: restorePasswordFieldsErrors,
      onChangeText: onChangeRestorePasswordText,
      onSubmit: onRestorePassword
    }
  }
}

export default useSigninAuthenticationProcess
