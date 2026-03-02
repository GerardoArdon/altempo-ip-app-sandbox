import { useCallback, useEffect } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { toast } from 'sonner'
import { useOnboardingStore, OnboardingStep } from '@/store/onboardingStore'
import { 
  getContinuationPrompt, 
  getStepCompletionMessage,
  getCelebrationMessage
} from '@/utils/onboardingMessages'

/**
 * Navigation options for onboarding flow
 */
interface NavigationOptions {
  /**
   * Whether to show a continuation prompt after completing the step
   * @default true
   */
  showContinuePrompt?: boolean
  
  /**
   * Whether to auto-redirect to the next step after completion
   * @default false
   */
  autoRedirect?: boolean
  
  /**
   * Delay in milliseconds before auto-redirecting
   * @default 2000
   */
  redirectDelay?: number
  
  /**
   * Custom success message to show on completion
   */
  customSuccessMessage?: string
  
  /**
   * Callback to execute after successful completion
   */
  onComplete?: () => void
  
  /**
   * Callback to execute before navigating to next step
   */
  beforeNavigate?: () => Promise<boolean> | boolean
}

/**
 * Navigation result returned by the hook
 */
interface UseOnboardingNavigationResult {
  /**
   * Complete the current step and optionally navigate to next
   */
  completeCurrentStep: (options?: NavigationOptions) => Promise<void>
  
  /**
   * Navigate to the next available step
   */
  goToNextStep: () => void
  
  /**
   * Navigate to the previous step
   */
  goToPreviousStep: () => void
  
  /**
   * Navigate to a specific step (with validation)
   */
  navigateToStep: (step: OnboardingStep) => void
  
  /**
   * Show a continue prompt for the next step
   */
  showContinuePrompt: (nextStep: OnboardingStep) => void
  
  /**
   * Check if navigation to next step is available
   */
  canGoToNextStep: boolean
  
  /**
   * Check if navigation to previous step is available
   */
  canGoToPreviousStep: boolean
  
  /**
   * Get the next recommended step
   */
  nextStep: OnboardingStep | null
  
  /**
   * Get the current step configuration
   */
  currentStepConfig: any
  
  /**
   * Overall progress percentage
   */
  progress: number
}

/**
 * Custom hook for managing onboarding navigation flow
 * 
 * Features:
 * - Auto-redirect after step completion
 * - Continue prompts with user confirmation
 * - Progress celebration messages
 * - Route validation and dependency checking
 * - Smooth transitions between steps
 * 
 * @example
 * ```tsx
 * const { completeCurrentStep, goToNextStep } = useOnboardingNavigation()
 * 
 * const handleSubmit = async (data) => {
 *   await saveProfileData(data)
 *   await completeCurrentStep({
 *     showContinuePrompt: true,
 *     autoRedirect: false
 *   })
 * }
 * ```
 */
export const useOnboardingNavigation = (): UseOnboardingNavigationResult => {
  const navigate = useNavigate()
  const location = useLocation()
  
  const {
    currentStep,
    steps,
    overallProgress,
    completeStep,
    goToNextStep: storeGoToNext,
    goToPreviousStep: storeGoToPrevious,
    setCurrentStep,
    canAccessStep,
    getNextAvailableStep,
    isOnboardingComplete,
    hideContinueDialog
  } = useOnboardingStore()
  
  // Get current step configuration
  const currentStepConfig = currentStep ? steps[currentStep] : null
  const nextAvailableStep = getNextAvailableStep()
  const canGoToNextStep = nextAvailableStep !== null
  const canGoToPreviousStep = currentStepConfig ? currentStepConfig.order > 1 : false
  
  /**
   * Navigate to a specific step with validation
   */
  const navigateToStep = useCallback((step: OnboardingStep) => {
    if (!canAccessStep(step)) {
      const stepConfig = steps[step]
      const dependencyNames = stepConfig.dependsOn
        ?.map(depStep => steps[depStep].name)
        .join(', ')
      
      toast.error('Paso no disponible', {
        description: `Debes completar los siguientes pasos primero: ${dependencyNames}`,
        duration: 4000
      })
      return
    }
    
    setCurrentStep(step)
    navigate(steps[step].route)
  }, [canAccessStep, steps, setCurrentStep, navigate])
  
  /**
   * Show continue prompt with toast notification
   */
  const showContinuePrompt = useCallback((nextStep: OnboardingStep) => {
    toast.success(
      getContinuationPrompt(currentStep as OnboardingStep, nextStep),
      {
        duration: 8000,
        action: {
          label: 'Continuar',
          onClick: () => {
            hideContinueDialog()
            navigateToStep(nextStep)
          }
        },
        cancel: {
          label: 'Más tarde',
          onClick: () => {
            hideContinueDialog()
            // Navigate to dashboard
            navigate('/music')
          }
        }
      }
    )
  }, [currentStep, currentStepConfig, steps, navigateToStep, navigate, hideContinueDialog])
  
  /**
   * Complete the current step with options
   */
  const completeCurrentStep = useCallback(async (options: NavigationOptions = {}) => {
    const {
      showContinuePrompt: showPrompt = true,
      autoRedirect = false,
      redirectDelay = 2000,
      customSuccessMessage,
      onComplete,
      beforeNavigate
    } = options
    
    if (!currentStep) {
      toast.error('Error', {
        description: 'No hay un paso activo para completar'
      })
      return
    }
    
    // Execute before navigate callback if provided
    if (beforeNavigate) {
      const canProceed = await Promise.resolve(beforeNavigate())
      if (!canProceed) {
        return
      }
    }
    
    // Mark step as completed
    completeStep(currentStep)
    
    // Show success message
    const successMessage = customSuccessMessage || getStepCompletionMessage(currentStep)
    toast.success(successMessage, {
      description: getCelebrationMessage(overallProgress),
      duration: 4000
    })
    
    // Execute onComplete callback
    if (onComplete) {
      onComplete()
    }
    
    // Check if onboarding is complete
    if (isOnboardingComplete()) {
      toast.success('¡Perfil completo!', {
        description: '🎉 Has completado todos los pasos del onboarding. ¡Ahora estás listo para recibir oportunidades!',
        duration: 6000,
        action: {
          label: 'Ver mi perfil',
          onClick: () => navigate('/music')
        }
      })
      return
    }
    
    // Get next step
    const nextStep = getNextAvailableStep()
    
    if (!nextStep) {
      // No more steps available
      navigate('/music')
      return
    }
    
    // Handle auto-redirect
    if (autoRedirect) {
      toast.info('Redirigiendo...', {
        description: `Continuando con ${steps[nextStep].name}`,
        duration: redirectDelay
      })
      
      setTimeout(() => {
        navigateToStep(nextStep)
      }, redirectDelay)
      return
    }
    
    // Show continue prompt
    if (showPrompt) {
      showContinuePrompt(nextStep)
    }
  }, [
    currentStep, 
    completeStep, 
    overallProgress, 
    isOnboardingComplete, 
    getNextAvailableStep, 
    steps, 
    navigate, 
    navigateToStep, 
    showContinuePrompt
  ])
  
  /**
   * Navigate to next step
   */
  const goToNextStep = useCallback(() => {
    const nextStep = storeGoToNext()
    if (nextStep) {
      navigate(steps[nextStep].route)
    } else {
      toast.info('No hay más pasos', {
        description: 'Has llegado al final del proceso de onboarding'
      })
    }
  }, [storeGoToNext, steps, navigate])
  
  /**
   * Navigate to previous step
   */
  const goToPreviousStep = useCallback(() => {
    const previousStep = storeGoToPrevious()
    if (previousStep) {
      navigate(steps[previousStep].route)
    } else {
      toast.info('No hay pasos anteriores', {
        description: 'Ya estás en el primer paso'
      })
    }
  }, [storeGoToPrevious, steps, navigate])
  
  // Mark current step as in progress when visiting its route
  useEffect(() => {
    if (currentStep && currentStepConfig) {
      const isOnCurrentRoute = location.pathname === currentStepConfig.route
      if (isOnCurrentRoute && currentStepConfig.status === 'not_started') {
        // Step will be marked as in progress by the route guard
      }
    }
  }, [currentStep, currentStepConfig, location.pathname])
  
  return {
    completeCurrentStep,
    goToNextStep,
    goToPreviousStep,
    navigateToStep,
    showContinuePrompt,
    canGoToNextStep,
    canGoToPreviousStep,
    nextStep: nextAvailableStep,
    currentStepConfig,
    progress: overallProgress
  }
}

/**
 * Hook for managing onboarding completion callbacks
 * Useful for triggering actions after specific steps are completed
 */
export const useOnboardingCompletionCallbacks = (callbacks: {
  onProfileComplete?: () => void
  onInstrumentsComplete?: () => void
  onServicesComplete?: () => void
  onAvailabilityComplete?: () => void
  onAllComplete?: () => void
}) => {
  const { completedSteps, isOnboardingComplete: checkComplete } = useOnboardingStore()
  
  useEffect(() => {
    const lastCompleted = completedSteps[completedSteps.length - 1]
    
    switch (lastCompleted) {
      case OnboardingStep.PROFILE:
        callbacks.onProfileComplete?.()
        break
      case OnboardingStep.INSTRUMENTS:
        callbacks.onInstrumentsComplete?.()
        break
      case OnboardingStep.SERVICES:
        callbacks.onServicesComplete?.()
        break
      case OnboardingStep.AVAILABILITY:
        callbacks.onAvailabilityComplete?.()
        break
    }
    
    if (checkComplete()) {
      callbacks.onAllComplete?.()
    }
  }, [completedSteps, checkComplete, callbacks])
}

/**
 * Hook to get navigation breadcrumbs for onboarding
 */
export const useOnboardingBreadcrumbs = () => {
  const { steps, currentStep } = useOnboardingStore()
  const sortedSteps = Object.values(steps).sort((a, b) => a.order - b.order)
  
  return sortedSteps.map(step => ({
    label: step?.name,
    route: step?.route,
    isActive: step?.id === currentStep,
    isCompleted: step?.status === 'completed',
    isAccessible: true // Will be checked by canAccessStep in component
  }))
}
