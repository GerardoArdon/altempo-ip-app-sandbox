import { useState } from 'react'
import { SigninFields, SigninRequiredFields } from '@/types'

const useSigninForm = () => {
  const [signinFields, setSigninFields] = useState<SigninFields>({
    username: '',
    password: '',
    rememberMe: true
  })
  const [requiredFieldsErrors, setRequiredFieldsErrors] =
    useState<SigninRequiredFields>()

  const resetForm = () => {
    setSigninFields({ username: '', password: '', rememberMe: true })
  }

  const onChangeText = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target

    setSigninFields((prevState) => ({
      ...prevState,
      [name]: value.trim()
    }))
  }

  const onChangeRememberMe = (newValue: boolean) => {
    setSigninFields((prevState) => ({
      ...prevState,
      rememberMe: newValue
    }))
  }

  const isValidUsername = (username: string) => {
    if (!username) return false
    const usernameRegex = /^[a-zA-Z0-9-_]{3,20}$/
    return usernameRegex.test(username)
  }

  const checkIfHasErrors = (): boolean => {
    let hasErrors = false

    if (signinFields?.username) {
      if (isValidUsername(signinFields?.username)) {
        setRequiredFieldsErrors((prevState) => ({
          ...prevState,
          username: undefined
        }))
      } else {
        setRequiredFieldsErrors((prevState) => ({
          ...prevState,
          username: 'El formato del username es incorrecto.'
        }))
        hasErrors = true
      }
    } else {
      setRequiredFieldsErrors((prevState) => ({
        ...prevState,
        username: 'El username es requerido.'
      }))
      hasErrors = true
    }

    if (signinFields?.password) {
      if (signinFields?.password.length < 8) {
        setRequiredFieldsErrors((prevState) => ({
          ...prevState,
          password: 'La contraseña debe tener al menos 8 caracteres.'
        }))
        return true
      } else {
        setRequiredFieldsErrors((prevState) => ({
          ...prevState,
          password: undefined
        }))
        hasErrors = false
      }
    } else {
      setRequiredFieldsErrors((prevState) => ({
        ...prevState,
        password: 'La contraseña es requerida.'
      }))
      return true
    }

    return hasErrors
  }

  return {
    signinFields,
    requiredFieldsErrors,
    onChangeText,
    onChangeRememberMe,
    checkIfHasErrors,
    resetForm
  }
}

export default useSigninForm
