import { useState } from 'react'
import {
  RequestRestorePasswordFields,
  RequestRestorePasswordRequiredFields
} from '@/types'
import { isValidEmail } from '@/utils/inputUtils'

const useRequestRestorePasswordForm = () => {
  const [requestRestoreFields, setRequestRestoreFields] =
    useState<RequestRestorePasswordFields>({ email: '' })
  const [requiredFieldsErrors, setRequiredFieldsErrors] =
    useState<RequestRestorePasswordRequiredFields>()

  const resetForm = () => {
    setRequestRestoreFields({ email: '' })
  }

  const onChangeText = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target

    setRequestRestoreFields((prevState) => ({
      ...prevState,
      [name]: value.trim()
    }))
  }

  const checkIfHasErrors = (): boolean => {
    let hasErrors = false

    if (requestRestoreFields?.email) {
      if (isValidEmail(requestRestoreFields?.email)) {
        setRequiredFieldsErrors((prevState) => ({
          ...prevState,
          email: undefined
        }))
        hasErrors = false
      } else {
        setRequiredFieldsErrors((prevState) => ({
          ...prevState,
          email: 'El formato del email es incorrecto.'
        }))
        return true
      }
    } else {
      setRequiredFieldsErrors((prevState) => ({
        ...prevState,
        email: 'El email es requerido.'
      }))
      return true
    }

    return hasErrors
  }

  return {
    requestRestoreFields,
    requiredFieldsErrors,
    onChangeText,
    checkIfHasErrors,
    resetForm
  }
}

export default useRequestRestorePasswordForm
