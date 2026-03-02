import { useOnboardingStore, OnboardingStep, StepStatus } from '@/store/onboardingStore'
import { useAuthStore } from '@/store/authStore'
import {
  OnboardingSummary,
  RouteProtectionResult,
  StepValidationResult
} from '@/types/onboarding.model'

/**
 * Get a comprehensive summary of the onboarding progress
 */
export const getOnboardingSummary = (): OnboardingSummary => {
  const state = useOnboardingStore.getState()
  const steps = Object.values(state.steps)

  const completedSteps = steps.filter(s => s.status === StepStatus.COMPLETED).length
  const inProgressSteps = steps.filter(s => s.status === StepStatus.IN_PROGRESS).length
  const notStartedSteps = steps.filter(s => s.status === StepStatus.NOT_STARTED).length
  const skippedSteps = steps.filter(s => s.status === StepStatus.SKIPPED).length

  const remainingSteps = steps.filter(
    s => s.status !== StepStatus.COMPLETED && s.status !== StepStatus.SKIPPED
  )
  const estimatedTimeRemaining = remainingSteps.reduce(
    (total, step) => total + step?.estimatedMinutes,
    0
  )

  const nextStep = state.getNextAvailableStep()
  const isComplete = state.isOnboardingComplete()

  return {
    totalSteps: steps.length,
    completedSteps,
    inProgressSteps,
    notStartedSteps,
    skippedSteps,
    overallProgress: state.overallProgress,
    estimatedTimeRemaining,
    currentStep: state.currentStep ? state.steps[state.currentStep] : null,
    nextStep: nextStep ? state.steps[nextStep] : null,
    isComplete,
    completionDate: isComplete ? new Date().toISOString() : undefined
  }
}

/**
 * Check if a route is protected by onboarding requirements
 */
export const checkRouteProtection = (route: string): RouteProtectionResult => {
  const state = useOnboardingStore.getState()
  const authState = useAuthStore.getState()

  // Not logged in - allow access (handled by auth guard)
  if (!authState.user) {
    return {
      canAccess: true,
      requiresCompletion: []
    }
  }

  // Onboarding has been skipped - allow access
  if (state.hasSkippedOnboarding) {
    return {
      canAccess: true,
      requiresCompletion: []
    }
  }

  // Onboarding is not active - allow access
  if (!state.isOnboardingActive) {
    return {
      canAccess: true,
      requiresCompletion: []
    }
  }

  // Find the step associated with this route
  const stepConfig = state.getStepByRoute(route)

  // Route is not part of onboarding - allow access if onboarding is complete
  if (!stepConfig) {
    const isComplete = state.isOnboardingComplete()
    if (isComplete) {
      return {
        canAccess: true,
        requiresCompletion: []
      }
    }

    // Block access to non-onboarding routes until onboarding is complete
    const incompleteSteps = state.getIncompleteSteps()
    return {
      canAccess: false,
      reason: 'Por favor, completa tu perfil antes de acceder a esta sección',
      redirectTo: incompleteSteps[0]?.route || '/edit-profile',
      requiresCompletion: incompleteSteps.map(s => s.id)
    }
  }

  // Check if step dependencies are met
  const canAccess = state.canAccessStep(stepConfig.id)

  if (!canAccess) {
    const blockedBy = stepConfig.dependsOn?.filter(
      depStep => state.steps[depStep].status !== StepStatus.COMPLETED
    ) || []

    return {
      canAccess: false,
      reason: 'Debes completar los pasos anteriores primero',
      redirectTo: blockedBy[0] ? state.steps[blockedBy[0]].route : '/edit-profile',
      blockedBy,
      requiresCompletion: blockedBy
    }
  }

  return {
    canAccess: true,
    requiresCompletion: []
  }
}

/**
 * Validate if a step has the required data to be completed
 */
export const validateStepCompletion = (step: OnboardingStep): StepValidationResult => {
  const authState = useAuthStore.getState()
  const user = authState.user

  if (!user) {
    return {
      isValid: false,
      errors: ['Usuario no autenticado'],
      completionPercentage: 0
    }
  }

  switch (step) {
    case OnboardingStep.PROFILE: {
      const authState = useAuthStore.getState()
      const musicProjectId = authState.musicProjectId
      const missingFields: string[] = []
      const warnings: string[] = []

      // Check backend completion status first
      const musicProject = user.music_project?.find((mp: any) => mp.id === musicProjectId)
      if (musicProject?.isProfileInfoCompleted) {
        return {
          isValid: true,
          completionPercentage: 100
        }
      }

      // Required fields
      if (!user.name) missingFields.push('Nombre completo')
      if (!user.country) missingFields.push('País')
      if (!user.birthdate) missingFields.push('Fecha de nacimiento')
      if (!user.gender) missingFields.push('Género')

      // Optional but recommended fields
      if (!user.phone) warnings.push('Teléfono (recomendado)')
      if (!user.timezone) warnings.push('Zona horaria (recomendado)')

      const totalFields = 4 // Required fields
      const completedFields = totalFields - missingFields.length
      const completionPercentage = Math.round((completedFields / totalFields) * 100)

      return {
        isValid: missingFields.length === 0,
        missingFields,
        warnings,
        completionPercentage
      }
    }

    case OnboardingStep.INSTRUMENTS: {
      const authState = useAuthStore.getState()
      const musicProjectId = authState.musicProjectId
      
      // Check backend completion status first
      const musicProject = user.music_project?.find((mp: any) => mp.id === musicProjectId)
      if (musicProject?.isInstrumentsCompleted) {
        return {
          isValid: true,
          completionPercentage: 100
        }
      }

      // Check if user has at least one instrument configured
      const hasInstruments = user.music_project?.some(
        project => project.instruments && project.instruments.length > 0
      )

      return {
        isValid: hasInstruments ?? false,
        missingFields: hasInstruments ? [] : ['Al menos un instrumento'],
        completionPercentage: hasInstruments ? 100 : 0
      }
    }

    case OnboardingStep.SERVICES: {
      const authState = useAuthStore.getState()
      const musicProjectId = authState.musicProjectId
      
      // Check backend completion status first
      const musicProject = user.music_project?.find((mp: any) => mp.id === musicProjectId)
      if (musicProject?.isServicesCompleted) {
        return {
          isValid: true,
          completionPercentage: 100
        }
      }

      // Check if user has configured services
      const selectedServices = authState.selectedServices || []
      const hasServices = selectedServices.length > 0

      return {
        isValid: hasServices,
        missingFields: hasServices ? [] : ['Al menos un servicio'],
        completionPercentage: hasServices ? 100 : 0
      }
    }

    case OnboardingStep.AVAILABILITY: {
      const authState = useAuthStore.getState()
      const musicProjectId = authState.musicProjectId
      
      // Check backend completion status first
      const musicProject = user.music_project?.find((mp: any) => mp.id === musicProjectId)
      if (musicProject?.isAvailabilityCompleted) {
        return {
          isValid: true,
          completionPercentage: 100
        }
      }

      // Check availability completion from authStore
      const isAvailabilityCompleted = authState.completedSteps.isAvailabilityCompleted

      return {
        isValid: isAvailabilityCompleted,
        missingFields: isAvailabilityCompleted ? [] : ['Configuración de disponibilidad'],
        completionPercentage: isAvailabilityCompleted ? 100 : 0
      }
    }

    default:
      return {
        isValid: false,
        errors: ['Paso no reconocido'],
        completionPercentage: 0
      }
  }
}

/**
 * Sync onboarding state with user profile data
 * Call this after user data is loaded or updated
 * 
 * Note: Backend completion flags are the source of truth.
 * This function only syncs from backend, no local validation overrides.
 */
export const syncOnboardingWithUserData = async () => {
  const onboardingState = useOnboardingStore.getState()
  const authState = useAuthStore.getState()

  if (!authState.user || !onboardingState.isOnboardingActive) {
    return
  }

  // Sync with backend to get latest completion status
  // Backend is the source of truth - no local validation overrides
  await onboardingState.syncWithBackend()
}

/**
 * Initialize onboarding for a new user
 */
export const initializeOnboardingForUser = async () => {
  const authState = useAuthStore.getState()
  const onboardingState = useOnboardingStore.getState()

  if (!authState.user) {
    return
  }

  // Always initialize to ensure backend sync happens
  // This will check for user changes and reset if needed
  await onboardingState.initializeOnboarding()
  
  // Sync with backend to ensure we have the latest state
  await syncOnboardingWithUserData()
}

/**
 * Get the current step's route for navigation
 */
export const getCurrentStepRoute = (): string | null => {
  const state = useOnboardingStore.getState()
  if (!state.currentStep) return null
  return state.steps[state.currentStep].route
}

/**
 * Get the next step's route for navigation
 */
export const getNextStepRoute = (): string | null => {
  const state = useOnboardingStore.getState()
  const nextStep = state.getNextAvailableStep()
  if (!nextStep) return null
  return state.steps[nextStep].route
}

/**
 * Calculate estimated time remaining in minutes
 */
export const getEstimatedTimeRemaining = (): number => {
  const state = useOnboardingStore.getState()
  const incompleteSteps = state.getIncompleteSteps()
  return incompleteSteps.reduce((total, step) => total + step?.estimatedMinutes, 0)
}

/**
 * Get completion percentage for a specific step
 */
export const getStepCompletionPercentage = (step: OnboardingStep): number => {
  const state = useOnboardingStore.getState()
  return state.steps[step].completionPercentage
}

/**
 * Check if a step is currently accessible
 */
export const isStepAccessible = (step: OnboardingStep): boolean => {
  const state = useOnboardingStore.getState()
  return state.canAccessStep(step)
}

/**
 * Get human-readable status text
 */
export const getStepStatusText = (status: StepStatus): string => {
  switch (status) {
    case StepStatus.NOT_STARTED:
      return 'No iniciado'
    case StepStatus.IN_PROGRESS:
      return 'En progreso'
    case StepStatus.COMPLETED:
      return 'Completado'
    case StepStatus.SKIPPED:
      return 'Omitido'
    default:
      return 'Desconocido'
  }
}

/**
 * Get step icon emoji or class name
 */
export const getStepIcon = (step: OnboardingStep): string => {
  const state = useOnboardingStore.getState()
  return state.steps[step].icon || 'check'
}

/**
 * Reset onboarding progress (for testing or re-onboarding)
 */
export const resetOnboardingProgress = () => {
  const state = useOnboardingStore.getState()
  state.resetOnboarding()
}
