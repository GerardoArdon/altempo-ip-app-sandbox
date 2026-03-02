import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'
import { useAuthStore } from './authStore'
import i18n from '@/locales/i18n'

/**
 * Onboarding Step Definition
 * Each step represents a required section of profile completion
 */
export enum OnboardingStep {
  PROFILE = 'profile',
  INSTRUMENTS = 'instruments',
  SERVICES = 'services',
  AVAILABILITY = 'availability'
}

/**
 * Step Status
 * - NOT_STARTED: User hasn't begun this step
 * - IN_PROGRESS: User has started but not completed
 * - COMPLETED: User has finished this step
 * - SKIPPED: User chose to skip (if allowed)
 */
export enum StepStatus {
  NOT_STARTED = 'not_started',
  IN_PROGRESS = 'in_progress',
  COMPLETED = 'completed',
  SKIPPED = 'skipped'
}

/**
 * Step Configuration
 * Defines the properties and requirements for each onboarding step
 */
export interface StepConfig {
  id: OnboardingStep
  name: string
  description: string
  route: string
  order: number
  required: boolean
  status: StepStatus
  completionPercentage: number
  estimatedMinutes: number
  icon?: string
  dependsOn?: OnboardingStep[] // Prerequisites for this step
}

/**
 * Onboarding State Interface
 */
interface OnboardingState {
  // Core State
  isOnboardingActive: boolean
  currentStep: OnboardingStep | null
  steps: Record<OnboardingStep, StepConfig>
  
  // Progress Tracking
  overallProgress: number
  completedSteps: OnboardingStep[]
  
  // UI State
  showOnboardingWidget: boolean
  showContinuePrompt: boolean
  promptMessage: string | null
  
  // Navigation State
  lastCompletedStep: OnboardingStep | null
  nextRecommendedStep: OnboardingStep | null
  
  // User Preferences
  hasSkippedOnboarding: boolean
  hasDismissedWidget: boolean
  lastInteractionDate: string | null
  userId: string | number | null // Track which user this onboarding data belongs to
  
  // Actions - Initialization
  initializeOnboarding: () => void
  resetOnboarding: () => void
  syncWithBackend: () => Promise<void>
  updateBackendProgress: (step: OnboardingStep) => Promise<boolean>
  
  // Actions - Step Management
  setCurrentStep: (step: OnboardingStep) => void
  completeStep: (step: OnboardingStep, completionData?: any) => void
  markStepInProgress: (step: OnboardingStep) => void
  updateStepProgress: (step: OnboardingStep, percentage: number) => void
  skipStep: (step: OnboardingStep) => void
  
  // Actions - Navigation
  goToNextStep: () => OnboardingStep | null
  goToPreviousStep: () => OnboardingStep | null
  canAccessStep: (step: OnboardingStep) => boolean
  getNextAvailableStep: () => OnboardingStep | null
  
  // Actions - Progress Calculation
  calculateOverallProgress: () => number
  getStepByRoute: (route: string) => StepConfig | null
  
  // Actions - UI Control
  toggleWidget: (show: boolean) => void
  dismissWidget: () => void
  showContinueDialog: (message: string) => void
  hideContinueDialog: () => void
  
  // Actions - User Preferences
  skipOnboarding: () => void
  resumeOnboarding: () => void
  updateLastInteraction: () => void
  
  // Actions - Validation
  isOnboardingComplete: () => boolean
  getIncompleteSteps: () => StepConfig[]
  getBlockedSteps: () => StepConfig[]
}

/**
 * Helper function to get translated step configuration
 */
const getTranslatedStepConfig = (step: OnboardingStep): Omit<StepConfig, 'status' | 'completionPercentage'> => {
  const baseConfigs = {
    [OnboardingStep.PROFILE]: {
      id: OnboardingStep.PROFILE,
      route: '/edit-profile',
      order: 1,
      required: true,
      estimatedMinutes: 5,
      dependsOn: []
    },
    [OnboardingStep.INSTRUMENTS]: {
      id: OnboardingStep.INSTRUMENTS,
      route: '/instruments',
      order: 2,
      required: true,
      estimatedMinutes: 3,
      dependsOn: [OnboardingStep.PROFILE]
    },
    [OnboardingStep.SERVICES]: {
      id: OnboardingStep.SERVICES,
      route: '/services',
      order: 3,
      required: true,
      estimatedMinutes: 7,
      dependsOn: [OnboardingStep.PROFILE, OnboardingStep.INSTRUMENTS]
    },
    [OnboardingStep.AVAILABILITY]: {
      id: OnboardingStep.AVAILABILITY,
      route: '/availability',
      order: 4,
      required: true,
      estimatedMinutes: 4,
      dependsOn: [OnboardingStep.PROFILE, OnboardingStep.INSTRUMENTS, OnboardingStep.SERVICES]
    }
  }

  const base = baseConfigs[step]
  return {
    ...base,
    name: i18n.t(`onboarding:steps.${step}.name`),
    description: i18n.t(`onboarding:steps.${step}.description`),
    icon: i18n.t(`onboarding:icons.${step}`)
  }
}

/**
 * Initial Step Configurations
 * Defines the default state for each onboarding step
 */
const getInitialSteps = (): Record<OnboardingStep, StepConfig> => {
  const steps = {} as Record<OnboardingStep, StepConfig>
  
  Object.values(OnboardingStep).forEach((step) => {
    const translated = getTranslatedStepConfig(step)
    steps[step] = {
      ...translated,
      status: StepStatus.NOT_STARTED,
      completionPercentage: 0
    }
  })
  
  return steps
}

const initialSteps = getInitialSteps()

/**
 * Helper function to check if profile is complete
 * Validates that all required profile information is filled:
 * 1. At least one musical genre
 * 2. Profile and cover images (not null)
 * 3. Biography is filled
 * 
 * Note: Albums/EPs/Singles validation is done separately when completing the step
 * since that data is fetched via API and not available in the user object
 */
export const isProfileComplete = (user: any, musicProjectId: number | null): boolean => {
  if (!user || !musicProjectId) return false
  
  // Find the current music project
  const musicProject = user.music_project?.find((mp: any) => mp.id === musicProjectId)
  if (!musicProject) return false
  
  // 1. Check for at least one musical genre
  const hasMusicalGenres = musicProject.music_genre_tags?.length > 0
  
  // 2. Check for profile and cover images (not null and not empty)
  const hasProfileImage = musicProject.profile_image !== null && musicProject.profile_image !== ''
  const hasCoverImage = musicProject.cover_image !== null && musicProject.cover_image !== ''
  
  // 3. Check for biography
  const hasBiography = musicProject.biography !== null && musicProject.biography !== '' && musicProject.biography?.trim().length > 0
  
  // All conditions must be met
  return hasMusicalGenres && hasProfileImage && hasCoverImage && hasBiography
}

/**
 * Onboarding Store
 * Central state management for the gamified onboarding experience
 */
export const useOnboardingStore = create<OnboardingState>()(
  persist(
    (set, get) => ({
      // Initial State
      isOnboardingActive: false,
      currentStep: null,
      steps: initialSteps,
      overallProgress: 0,
      completedSteps: [],
      showOnboardingWidget: true,
      showContinuePrompt: false,
      promptMessage: null,
      lastCompletedStep: null,
      nextRecommendedStep: OnboardingStep.PROFILE,
      hasSkippedOnboarding: false,
      hasDismissedWidget: false,
      lastInteractionDate: null,
      userId: null as string | number | null,

      // Initialization
      initializeOnboarding: async () => {
        const authState = useAuthStore.getState()
        const user = authState.user

        if (!user) return
        // Check if this is a different user - if so, reset everything
        const currentState = get()
        if (currentState.userId !== null && currentState.userId !== user.id) {
          get().resetOnboarding()
        }

        set({
          isOnboardingActive: true,
          currentStep: OnboardingStep.PROFILE,
          showOnboardingWidget: true,
          userId: user.id
        })

        // Sync with backend to get the latest completion status
        // Backend is the source of truth for completion state
        await get().syncWithBackend()

        // Calculate overall progress based on backend state
        get().calculateOverallProgress()
      },

      resetOnboarding: () => {
        // Create a fresh copy of initial steps with current translations
        const freshSteps = getInitialSteps()

        set({
          isOnboardingActive: false,
          currentStep: null,
          steps: freshSteps,
          overallProgress: 0,
          completedSteps: [],
          lastCompletedStep: null,
          nextRecommendedStep: OnboardingStep.PROFILE,
          hasSkippedOnboarding: false,
          hasDismissedWidget: false,
          showOnboardingWidget: true,
          showContinuePrompt: false,
          promptMessage: null,
          userId: null
        })
      },

      // Step Management
      setCurrentStep: (step: OnboardingStep) => {
        const state = get()
        if (state.canAccessStep(step)) {
          set({ currentStep: step })
          get().updateLastInteraction()
        }
      },

      completeStep: async (step: OnboardingStep, _completionData?: any) => {
        const state = get()
        const updatedSteps = { ...state.steps }
        
        updatedSteps[step] = {
          ...updatedSteps[step],
          status: StepStatus.COMPLETED,
          completionPercentage: 100
        }

        const newCompletedSteps = state.completedSteps.includes(step)
          ? state.completedSteps
          : [...state.completedSteps, step]

        set({
          steps: updatedSteps,
          completedSteps: newCompletedSteps,
          lastCompletedStep: step
        })

        // Update backend with completion status
        await get().updateBackendProgress(step)

        // Calculate next step
        const nextStep = get().getNextAvailableStep()
        set({ nextRecommendedStep: nextStep })

        // Recalculate overall progress
        get().calculateOverallProgress()

        // Check if onboarding is complete
        if (get().isOnboardingComplete()) {
          set({
            isOnboardingActive: false,
            showContinuePrompt: false
          })
        } else if (nextStep) {
          // Show continue prompt for next step
          const nextStepConfig = state.steps[nextStep]
          const message = i18n.t('onboarding:messages.stepCompleted', {
            stepName: updatedSteps[step].name,
            nextStepName: nextStepConfig.name
          })
          get().showContinueDialog(message)
        }

        get().updateLastInteraction()
      },

      markStepInProgress: (step: OnboardingStep) => {
        const state = get()
        if (state.steps[step].status === StepStatus.NOT_STARTED) {
          const updatedSteps = { ...state.steps }
          updatedSteps[step] = {
            ...updatedSteps[step],
            status: StepStatus.IN_PROGRESS
          }
          set({ steps: updatedSteps })
        }
        get().updateLastInteraction()
      },

      updateStepProgress: (step: OnboardingStep, percentage: number) => {
        const state = get()
        const updatedSteps = { ...state.steps }
        updatedSteps[step] = {
          ...updatedSteps[step],
          completionPercentage: Math.min(100, Math.max(0, percentage))
        }
        set({ steps: updatedSteps })
        get().calculateOverallProgress()
      },

      skipStep: (step: OnboardingStep) => {
        const state = get()
        const stepConfig = state.steps[step]
        
        if (!stepConfig.required) {
          const updatedSteps = { ...state.steps }
          updatedSteps[step] = {
            ...updatedSteps[step],
            status: StepStatus.SKIPPED,
            completionPercentage: 100 // Count as complete for progress
          }
          set({ steps: updatedSteps })
          get().calculateOverallProgress()
        }
      },

      // Navigation
      goToNextStep: () => {
        const nextStep = get().getNextAvailableStep()
        if (nextStep) {
          set({ currentStep: nextStep })
          return nextStep
        }
        return null
      },

      goToPreviousStep: () => {
        const state = get()
        if (!state.currentStep) return null

        const currentOrder = state.steps[state.currentStep].order
        const previousStep = Object.values(state.steps).find(
          step => step?.order === currentOrder - 1
        )

        if (previousStep) {
          set({ currentStep: previousStep.id })
          return previousStep.id
        }
        return null
      },

      canAccessStep: (step: OnboardingStep) => {
        const state = get()
        const stepConfig = state.steps[step]

        // No dependencies, can access
        if (!stepConfig.dependsOn || stepConfig.dependsOn.length === 0) {
          return true
        }

        // Check if all dependencies are completed or skipped
        return stepConfig.dependsOn.every(depStep => {
          const depStatus = state.steps[depStep].status
          return depStatus === StepStatus.COMPLETED || depStatus === StepStatus.SKIPPED
        })
      },

      getNextAvailableStep: () => {
        const state = get()
        const sortedSteps = Object.values(state.steps).sort((a, b) => a.order - b.order)

        for (const step of sortedSteps) {
          if (
            (step?.status === StepStatus.NOT_STARTED || step?.status === StepStatus.IN_PROGRESS) &&
            state.canAccessStep(step?.id)
          ) {
            return step?.id
          }
        }

        return null
      },

      // Progress Calculation
      calculateOverallProgress: () => {
        const state = get()
        const totalSteps = Object.keys(state.steps).length
        const completedCount = Object.values(state.steps).filter(
          step => step?.status === StepStatus.COMPLETED || step?.status === StepStatus.SKIPPED
        ).length

        const progress = Math.round((completedCount / totalSteps) * 100)
        set({ overallProgress: progress })
        return progress
      },

      getStepByRoute: (route: string) => {
        const state = get()
        return Object.values(state.steps).find(step => step?.route === route) || null
      },

      // UI Control
      toggleWidget: (show: boolean) => {
        set({ showOnboardingWidget: show })
      },

      dismissWidget: () => {
        set({
          showOnboardingWidget: false,
          hasDismissedWidget: true
        })
        get().updateLastInteraction()
      },

      showContinueDialog: (message: string) => {
        set({
          showContinuePrompt: true,
          promptMessage: message
        })
      },

      hideContinueDialog: () => {
        set({
          showContinuePrompt: false,
          promptMessage: null
        })
      },

      // User Preferences
      skipOnboarding: () => {
        set({
          hasSkippedOnboarding: true,
          isOnboardingActive: false,
          showOnboardingWidget: false,
          showContinuePrompt: false
        })
        get().updateLastInteraction()
      },

      resumeOnboarding: () => {
        set({
          hasSkippedOnboarding: false,
          isOnboardingActive: true,
          showOnboardingWidget: true
        })
        get().updateLastInteraction()
      },

      updateLastInteraction: () => {
        set({ lastInteractionDate: new Date().toISOString() })
      },

      // Validation
      isOnboardingComplete: () => {
        const state = get()
        return Object.values(state.steps).every(
          step =>
            !step?.required ||
            step?.status === StepStatus.COMPLETED ||
            step?.status === StepStatus.SKIPPED
        )
      },

      getIncompleteSteps: () => {
        const state = get()
        return Object.values(state.steps).filter(
          step =>
            step?.status !== StepStatus.COMPLETED &&
            step?.status !== StepStatus.SKIPPED
        )
      },

      getBlockedSteps: () => {
        const state = get()
        return Object.values(state.steps).filter(
          step => !state.canAccessStep(step?.id)
        )
      },

      // Backend Synchronization
      syncWithBackend: async () => {
        const authState = useAuthStore.getState()
        const { user, musicProjectId } = authState

        if (!user || !musicProjectId) {
          console.warn('Cannot sync with backend: No user or music project')
          return
        }

        // Find the current music project
        const musicProject = user.music_project?.find((mp: any) => mp.id === musicProjectId)
        if (!musicProject) {
          console.warn('Cannot sync with backend: Music project not found')
          return
        }

        // Update local state based on backend data
        const state = get()
        const updatedSteps = { ...state.steps }

        // Map backend properties to onboarding steps
        const backendStepMap: Record<string, OnboardingStep> = {
          isProfileInfoCompleted: OnboardingStep.PROFILE,
          isInstrumentsCompleted: OnboardingStep.INSTRUMENTS,
          isServicesCompleted: OnboardingStep.SERVICES,
          isAvailabilityCompleted: OnboardingStep.AVAILABILITY
        }

        Object.entries(backendStepMap).forEach(([backendKey, step]) => {
          const isCompleted = musicProject[backendKey as keyof typeof musicProject]
          if (isCompleted && updatedSteps[step].status !== StepStatus.COMPLETED) {
            // Get fresh translations for the step
            const translated = getTranslatedStepConfig(step)
            updatedSteps[step] = {
              ...translated,
              status: StepStatus.COMPLETED,
              completionPercentage: 100
            }
          } else if (!isCompleted && updatedSteps[step].status === StepStatus.COMPLETED) {
            // Get fresh translations for the step
            const translated = getTranslatedStepConfig(step)
            updatedSteps[step] = {
              ...translated,
              status: StepStatus.NOT_STARTED,
              completionPercentage: 0
            }
          } else {
            // Update translations even if status hasn't changed
            const translated = getTranslatedStepConfig(step)
            updatedSteps[step] = {
              ...updatedSteps[step],
              name: translated.name,
              description: translated.description,
              icon: translated.icon
            }
          }
        })

        set({ steps: updatedSteps })
        get().calculateOverallProgress()
      },

      updateBackendProgress: async (step: OnboardingStep) => {
        const authState = useAuthStore.getState()
        const { musicProjectId } = authState

        if (!musicProjectId) {
          return false
        }

        // Map onboarding steps to backend properties
        const stepToBackendMap: Record<OnboardingStep, string> = {
          [OnboardingStep.PROFILE]: 'isProfileInfoCompleted',
          [OnboardingStep.INSTRUMENTS]: 'isInstrumentsCompleted',
          [OnboardingStep.SERVICES]: 'isServicesCompleted',
          [OnboardingStep.AVAILABILITY]: 'isAvailabilityCompleted'
        }

        const backendProperty = stepToBackendMap[step]
        if (!backendProperty) {
          return false
        }

        try {
          const { api } = await import('@/services/apiService')
          const response = await api.patch(
            `/api/musician/projects/${musicProjectId}/`,
            { [backendProperty]: true }
          )

          if (response.status === 200) {
            return true
          } else {
            console.error(`Failed to update backend: ${response.message}`)
            return false
          }
        } catch (error) {
          console.error(`Error updating backend progress for ${step}:`, error)
          return false
        }
      }
    }),
    {
      name: 'onboarding-storage',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        isOnboardingActive: state.isOnboardingActive,
        currentStep: state.currentStep,
        steps: state.steps,
        overallProgress: state.overallProgress,
        completedSteps: state.completedSteps,
        lastCompletedStep: state.lastCompletedStep,
        nextRecommendedStep: state.nextRecommendedStep,
        hasSkippedOnboarding: state.hasSkippedOnboarding,
        hasDismissedWidget: state.hasDismissedWidget,
        lastInteractionDate: state.lastInteractionDate,
        userId: state.userId
      })
    }
  )
)

/**
 * Utility Hooks
 */

/**
 * Hook to get the current onboarding step configuration
 */
export const useCurrentStepConfig = () => {
  const { currentStep, steps } = useOnboardingStore()
  return currentStep ? steps[currentStep] : null
}

/**
 * Hook to check if a specific step is accessible
 */
export const useCanAccessStep = (step: OnboardingStep) => {
  const canAccessStep = useOnboardingStore(state => state.canAccessStep)
  return canAccessStep(step)
}

/**
 * Hook to get all completed steps
 */
export const useCompletedSteps = () => {
  return useOnboardingStore(state => state.completedSteps)
}

/**
 * Hook to get onboarding progress percentage
 */
export const useOnboardingProgress = () => {
  return useOnboardingStore(state => state.overallProgress)
}

/**
 * Hook to check if onboarding is complete
 */
export const useIsOnboardingComplete = () => {
  const isComplete = useOnboardingStore(state => state.isOnboardingComplete)
  return isComplete()
}

/**
 * Hook to get steps sorted by order
 */
export const useSortedSteps = () => {
  const steps = useOnboardingStore(state => state.steps)
  return Object.values(steps).sort((a, b) => a.order - b.order)
}
