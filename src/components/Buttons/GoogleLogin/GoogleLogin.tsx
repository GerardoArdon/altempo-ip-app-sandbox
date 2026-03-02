import { useGoogleLogin } from '@react-oauth/google'
import { useNavigate } from 'react-router-dom'
import { api } from '@/services/apiService'
import { useAuthStore } from '@/store/authStore'
import { initializeOnboardingForUser } from '@/utils/onboardingHelpers'
import { toast } from 'sonner'

const GoogleLoginButton = () => {
  const navigate = useNavigate()
  const { setCredentials, setUser } = useAuthStore()

  interface GoogleAuthResponse {
    access: string
    refresh?: string
    user: {
      id: number
      email: string
      name: string
      username?: string
      profile_image?: string
      music_project?: any[]
      [key: string]: any
    }
  }

  const login = useGoogleLogin({
    onSuccess: async (codeResponse) => {
      try {

        // Send the authorization code to Django Allauth backend
        // Allauth expects the code in the 'code' field
        const response = await api.post<GoogleAuthResponse>('/auth/google/', {
          code: codeResponse.code
        })

        if (response.status === 200 && response.data) {
          const { access, user } = response.data

          // Store authentication tokens
          setCredentials(access, true) // true = remember me for Google logins
          
          // Store user data (setUser accepts partial data and handles it)
          setUser(user as any)

          toast.success(`¡Bienvenido${user.name ? `, ${user.name.split(' ')[0]}` : ''}!`)

          // Check if user needs onboarding
          const hasProjects = user.music_project && user.music_project.length > 0
          const hasCompleteProfile = hasProjects && user.music_project!.some(
            (project: any) => 
              project.isProfileInfoCompleted && 
              project.isInstrumentsCompleted && 
              project.isServicesCompleted &&
              project.isAvailabilityCompleted
          )

          if (!hasProjects || !hasCompleteProfile) {
            // User needs to complete onboarding
            toast.info('Completa tu perfil para acceder a todas las funciones', {
              duration: 4000
            })
            
            // Initialize onboarding flow
            await initializeOnboardingForUser()
            
            // Navigate to first incomplete step
            navigate('/edit-profile')
          } else {
            // User has complete profile, go to dashboard
            navigate('/dashboard')
          }
        } else {
          throw new Error(response.message || 'Error en la autenticación')
        }
      } catch (error: any) {
        console.error('Error al iniciar sesión con Google:', error)
        
        const errorMessage = error.response?.data?.detail || 
                            error.response?.data?.error || 
                            error.response?.data?.message ||
                            error.message

        if (error.response?.status === 400) {
          toast.error('Error al validar la cuenta de Google. Por favor, intenta de nuevo.')
          console.error('Validation error:', error.response?.data)
        } else if (error.response?.status === 401) {
          toast.error('Credenciales de Google inválidas')
        } else if (error.response?.status === 409) {
          toast.error('Esta cuenta de Google ya está vinculada a otro usuario')
        } else {
          toast.error(errorMessage || 'Error al iniciar sesión. Por favor, intenta nuevamente.')
        }
      }
    },
    onError: (error) => {
      console.error('Google login error:', error)
      toast.error('No se pudo iniciar sesión con Google')
    },
    flow: 'auth-code', // Use authorization code flow for Django Allauth
  })

  return (
    <button
      type="button"
      onClick={() => login()}
      className="btn-google-login w-full flex items-center justify-center gap-3 px-4 py-2.5 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
    >
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M17.64 9.20443C17.64 8.56625 17.5827 7.95262 17.4764 7.36353H9V10.8449H13.8436C13.635 11.9699 13.0009 12.9231 12.0477 13.5613V15.8194H14.9564C16.6582 14.2526 17.64 11.9453 17.64 9.20443Z" fill="#4285F4"/>
        <path d="M9 18C11.43 18 13.4673 17.1941 14.9564 15.8195L12.0477 13.5613C11.2418 14.1013 10.2109 14.4204 9 14.4204C6.65591 14.4204 4.67182 12.8372 3.96409 10.71H0.957275V13.0418C2.43818 15.9831 5.48182 18 9 18Z" fill="#34A853"/>
        <path d="M3.96409 10.71C3.78409 10.17 3.68182 9.59318 3.68182 9C3.68182 8.40682 3.78409 7.83 3.96409 7.29V4.95818H0.957275C0.347727 6.17318 0 7.54773 0 9C0 10.4523 0.347727 11.8268 0.957275 13.0418L3.96409 10.71Z" fill="#FBBC05"/>
        <path d="M9 3.57955C10.3214 3.57955 11.5077 4.03364 12.4405 4.92545L15.0218 2.34409C13.4632 0.891818 11.4259 0 9 0C5.48182 0 2.43818 2.01682 0.957275 4.95818L3.96409 7.29C4.67182 5.16273 6.65591 3.57955 9 3.57955Z" fill="#EA4335"/>
      </svg>
      <span className="text-sm font-medium text-gray-700">Continuar con Google</span>
    </button>
  )
}

export default GoogleLoginButton
