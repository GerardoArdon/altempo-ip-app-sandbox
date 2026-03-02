import { useState } from 'react'
import { RestorePasswordFields, RestorePasswordRequiredFields } from '@/types'

const useRestorePasswordForm = () => {
  const [restorePasswordFields, setRestorePasswordFields] =
    useState<RestorePasswordFields>({ password: '', confirmPassword: '' })
  const [requiredFieldsErrors, setRequiredFieldsErrors] =
    useState<RestorePasswordRequiredFields>()

  const resetForm = () => {
    setRestorePasswordFields({ password: '', confirmPassword: '' })
  }

  const onChangeText = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target

    setRestorePasswordFields((prevState) => ({
      ...prevState,
      [name]: value.trim()
    }))
  }

  const checkIfHasErrors = (): boolean => {
    let hasErrors = false

    if (restorePasswordFields?.password) {
      if (restorePasswordFields?.password.length < 8) {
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

    if (restorePasswordFields?.confirmPassword) {
      if (
        restorePasswordFields?.confirmPassword !==
        restorePasswordFields?.password
      ) {
        setRequiredFieldsErrors((prevState) => ({
          ...prevState,
          confirmPassword: 'Las contraseñas no coinciden.'
        }))
        return true
      } else {
        setRequiredFieldsErrors((prevState) => ({
          ...prevState,
          confirmPassword: undefined
        }))
        hasErrors = false
      }
    } else {
      setRequiredFieldsErrors((prevState) => ({
        ...prevState,
        confirmPassword: 'Debe confirmar la contraseña para poder continuar.'
      }))
      return true
    }

    return hasErrors
  }

  return {
    restorePasswordFields,
    requiredFieldsErrors,
    onChangeText,
    checkIfHasErrors,
    resetForm
  }
}

export default useRestorePasswordForm
