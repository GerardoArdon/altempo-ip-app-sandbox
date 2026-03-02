import { useEffect } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { toast } from 'sonner'

/**
 * OnboardingRedirectHandler
 * 
 * Displays a message when user is redirected due to onboarding restrictions
 * Place this component in your main layout or app component
 * 
 * @example
 * ```tsx
 * function App() {
 *   return (
 *     <>
 *       <OnboardingRedirectHandler />
 *       <Router />
 *     </>
 *   )
 * }
 * ```
 */
export const OnboardingRedirectHandler: React.FC = () => {
  const location = useLocation()
  const navigate = useNavigate()

  useEffect(() => {
    const state = location.state as any

    if (state?.fromRedirect && state?.message) {
      // Display the redirect message
      toast.info(state.message, {
        duration: 5000,
        position: 'top-center',
        action: state.blockedRoute
          ? {
              label: 'Volver',
              onClick: () => navigate(state.blockedRoute)
            }
          : undefined
      })

      // Clear the state to prevent showing the message again
      navigate(location.pathname, { replace: true, state: {} })
    }
  }, [location, navigate])

  return null
}
