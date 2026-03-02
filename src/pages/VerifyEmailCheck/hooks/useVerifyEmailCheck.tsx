/* eslint-disable react-hooks/exhaustive-deps */
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import AuthApi from '@/services/authServices'
import { useAuthStore } from '@/store/authStore'

const useVerifyEmailCheck = () => {
    const navigate = useNavigate()
    const [status, setStatus] = useState<'success' | 'error' | 'idle'>('idle')
    const [message, setMessage] = useState<{
        title: string
        description: string
    }>({
        title: 'Verifica tu correo electrónico',
        description:
            'Hemos enviado un enlace de verificación a tu correo electrónico. Por favor, haz clic en el enlace para verificar tu cuenta y luego presiona el botón para continuar.'
    })
    const [isLoading, setIsLoading] = useState<boolean>(false)
    const [loadingSend, setLoadingSend] = useState<boolean>(false)
    const [isEditingEmail, setIsEditingEmail] = useState<boolean>(false)
    const [newEmail, setNewEmail] = useState<string>('')
    const [emailError, setEmailError] = useState<string>('')
    const [isUpdatingEmail, setIsUpdatingEmail] = useState<boolean>(false)
    const { user, setUser } = useAuthStore()

    const checkVerificationStatus = async () => {
        setIsLoading(true)
        setStatus('idle')
        setMessage({ title: 'Verificando...', description: '' })
        try {
            if (!user?.id) {
                throw new Error('No se encontró el ID de perfil del usuario.')
            }
            const result = await AuthApi.checkVerified(user.id)

            if (result && result.data.verified) {
                setStatus('success')
                setMessage({
                    title: 'Email verificado correctamente',
                    description: 'Ahora puedes continuar con el proceso de registro.'
                })
                // update the verification status for the current user
                setUser({ ...user, verified: true })
                if (user.accountType === 'TALENT_HUNTER' || user.accountType === 'STUDENT') {
                    setTimeout(() => {
                        navigate('/talent-hunter')
                    }, 3000)
                } else {
                    setTimeout(() => {
                        navigate('/musician-profile-type')
                    }, 3000)
                }
            } else {
                setStatus('error')
                setMessage({
                    title: 'Error al verificar el email',
                    description:
                        result?.message ??
                        'No hemos podido verificar tu correo. Por favor, intenta de nuevo.'
                })
            }
        } catch (error: any) {
            setStatus('error')
            setMessage({
                title: 'Error al verificar el email',
                description:
                    error.message ??
                    'Ocurrió un error inesperado. Por favor, intenta de nuevo.'
            })
        } finally {
            setIsLoading(false)
        }
    }

    const sendEmail = async () => {
        setLoadingSend(true)
        try {
            const response = await AuthApi.sendEmailVerify()
            if (response.data.verify && user) {
                setUser({ ...user, verified: true })
                if (user.accountType === 'TALENT_HUNTER' || user.accountType === 'STUDENT') {
                    setTimeout(() => {
                        navigate('/talent-hunter')
                    }, 3000)
                } else {
                    setTimeout(() => {
                        navigate('/musician-profile-type')
                    }, 3000)
                }
            }
        } catch (error) {
            console.error(error)
        }
        setLoadingSend(false)
    }

    const validateEmail = (email: string): boolean => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
        return emailRegex.test(email)
    }

    const handleEmailChange = (email: string) => {
        setNewEmail(email)
        if (emailError) {
            setEmailError('')
        }
    }

    const updateEmail = async () => {
        if (!newEmail.trim()) {
            setEmailError('Por favor, ingresa un correo electrónico')
            return
        }

        if (!validateEmail(newEmail)) {
            setEmailError('Por favor, ingresa un correo electrónico válido')
            return
        }

        if (newEmail === user?.email) {
            setEmailError('El correo electrónico es el mismo que el actual')
            return
        }

        setIsUpdatingEmail(true)
        setEmailError('')

        try {
            const response = await AuthApi.updateProfile({ email: newEmail })
            
            if (response && response.data && user) {
                // Update user in store with new email
                setUser({ ...user, email: newEmail, verified: false })
                
                // Send new verification email
                await AuthApi.sendEmailVerify()
                
                setIsEditingEmail(false)
                setNewEmail('')
                setMessage({
                    title: 'Correo actualizado exitosamente',
                    description: `Hemos enviado un nuevo enlace de verificación a ${newEmail}. Por favor, revisa tu bandeja de entrada.`
                })
                setStatus('idle')
            }
        } catch (error: any) {
            console.error('Error updating email:', error)
            
            if (error.response?.status === 400) {
                setEmailError(
                    error.response?.data?.email?.[0] || 
                    'Este correo electrónico ya está en uso o no es válido'
                )
            } else if (error.response?.status === 409) {
                setEmailError('Este correo electrónico ya está registrado')
            } else {
                setEmailError('Error al actualizar el correo. Por favor, intenta nuevamente.')
            }
        } finally {
            setIsUpdatingEmail(false)
        }
    }

    const toggleEditEmail = () => {
        setIsEditingEmail(!isEditingEmail)
        setNewEmail('')
        setEmailError('')
    }

    return { 
        status, 
        message, 
        isLoading, 
        checkVerificationStatus, 
        sendEmail, 
        loadingSend,
        isEditingEmail,
        newEmail,
        emailError,
        isUpdatingEmail,
        handleEmailChange,
        updateEmail,
        toggleEditEmail
    }
}

export default useVerifyEmailCheck
