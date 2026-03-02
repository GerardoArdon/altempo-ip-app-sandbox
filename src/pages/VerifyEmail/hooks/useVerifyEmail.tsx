/* eslint-disable react-hooks/exhaustive-deps */
import { useState, useEffect } from 'react'
import { useSearchParams, useNavigate } from 'react-router-dom'
import AuthApi from '@/services/authServices'
import { isSuccessStatusCode } from '@/utils/apiUtils'

const useVerifyEmail = () => {
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const [status, setStatus] = useState<'success' | 'error'>()
  const [message, setMessage] = useState<{
    title: string
    description: string
  }>({ title: 'Verificando tu correo electrónico...', description: '' })
  const [isLoading, setIsLoading] = useState<boolean>(true)

  const verifyToken = async (token: string) => {
    setIsLoading(true)
    try {
      const result = await AuthApi.verifyEmail(token)

      if (result && isSuccessStatusCode(result?.status)) {
        setStatus('success')
        setMessage({
          title: 'Email verificado correctamente',
          description: result.data.message
        })

        setTimeout(() => {
          navigate('/musician-profile-type')
        }, 3000)
      } else {
        setStatus('error')
        setMessage({
          title: 'Error al verificar el email',
          description: result?.message ?? ''
        })
      }
    } catch (error: any) {
      setStatus('error')
      setMessage({
        title: 'Error al verificar el email',
        description: error.message
      })
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    const token = searchParams.get('token')

    if (!token) {
      setStatus('error')
      setMessage({
        title: 'Error al verificar el email',
        description: 'No se encontró el token de verificación'
      })
      return
    }

    verifyToken(token)
  }, [])

  return { status, message, isLoading }
}

export default useVerifyEmail
