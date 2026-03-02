import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { useOnboardingStore } from '@/store/onboardingStore'
import { useAuthStore } from '@/store/authStore'
import {
  isOnboardingRoute,
  shouldBypassOnboarding,
  getStepForRoute,
  shouldShowOnboardingWidget
} from '@/utils/routeGuardHelpers'
import { initializeOnboardingForUser, syncOnboardingWithUserData } from '@/utils/onboardingHelpers'

/**
 * useOnboardingRouteSync
 * 
 * Hook to synchronize onboarding state with route changes
 * Handles:
 * - Initializing onboarding for new users
 * - Marking steps as in-progress when visiting onboarding routes
 * - Showing/hiding the onboarding widget based on route
 * - Syncing onboarding state with user data
 * 
 * Usage: Call this hook in your RouteController or main App component
 */
export const useOnboardingRouteSync = () => {
  const location = useLocation()
  const user = useAuthStore(state => state.user)
  const {
    isOnboardingActive,
    hasSkippedOnboarding,
    markStepInProgress,
    setCurrentStep,
    toggleWidget
  } = useOnboardingStore()

  // Initialize onboarding when user logs in
  useEffect(() => {
    if (user && !isOnboardingActive && !hasSkippedOnboarding) {
      initializeOnboardingForUser()
    }
  }, [user, isOnboardingActive, hasSkippedOnboarding])

  // Sync with user data periodically
  useEffect(() => {
    if (user && isOnboardingActive) {
      syncOnboardingWithUserData()
    }
  }, [user, isOnboardingActive, location.pathname])

  // Handle route changes
  useEffect(() => {
    const currentPath = location.pathname

    // Check if this is an onboarding route
    if (isOnboardingRoute(currentPath)) {
      const step = getStepForRoute(currentPath)
      
      if (step && isOnboardingActive && !hasSkippedOnboarding) {
        // Mark step as in-progress
        markStepInProgress(step)
        setCurrentStep(step)
      }
    }

    // Control widget visibility based on route
    const showWidget = shouldShowOnboardingWidget(currentPath)
    toggleWidget(showWidget && isOnboardingActive && !hasSkippedOnboarding)

  }, [
    location.pathname,
    isOnboardingActive,
    hasSkippedOnboarding,
    markStepInProgress,
    setCurrentStep,
    toggleWidget
  ])
}

/**
 * useOnboardingRedirect
 * 
 * Hook to handle automatic redirects during onboarding
 * Redirects users to the next incomplete step if they try to access
 * a route that requires onboarding completion
 * 
 * @returns Object with redirect information
 */
export const useOnboardingRedirect = () => {
  const location = useLocation()
  const {
    isOnboardingActive,
    hasSkippedOnboarding,
    isOnboardingComplete,
    getNextAvailableStep,
    steps
  } = useOnboardingStore()

  const currentPath = location.pathname

  // Don't redirect if onboarding is not active or user has skipped
  if (!isOnboardingActive || hasSkippedOnboarding) {
    return { shouldRedirect: false, redirectTo: null }
  }

  // Don't redirect if on a bypass route
  if (shouldBypassOnboarding(currentPath)) {
    return { shouldRedirect: false, redirectTo: null }
  }

  // Don't redirect if onboarding is complete
  if (isOnboardingComplete()) {
    return { shouldRedirect: false, redirectTo: null }
  }

  // Don't redirect if on an onboarding route
  if (isOnboardingRoute(currentPath)) {
    return { shouldRedirect: false, redirectTo: null }
  }

  // Redirect to next incomplete step
  const nextStep = getNextAvailableStep()
  if (nextStep) {
    return {
      shouldRedirect: true,
      redirectTo: steps[nextStep].route,
      reason: 'Por favor, completa tu perfil antes de continuar'
    }
  }

  return { shouldRedirect: false, redirectTo: null }
}

/**
 * useOnboardingProgress
 * 
 * Hook to track and report onboarding progress
 * Useful for analytics and user feedback
 */
export const useOnboardingProgressTracking = () => {
  const {
    overallProgress,
    completedSteps,
    currentStep,
    steps
  } = useOnboardingStore()

  const currentStepConfig = currentStep ? steps[currentStep] : null

  return {
    progress: overallProgress,
    completedCount: completedSteps.length,
    totalSteps: Object.keys(steps).length,
    currentStepName: currentStepConfig?.name || null,
    currentStepDescription: currentStepConfig?.description || null,
    estimatedTimeRemaining: Object.values(steps)
      .filter(s => s.status === 'not_started' || s.status === 'in_progress')
      .reduce((total, s) => total + s.estimatedMinutes, 0)
  }
}
