import React, { useEffect, useMemo } from 'react'
import { Navigate, useLocation } from 'react-router-dom'
import { useAuthStore } from '@/store/authStore'
import { useOnboardingStore, OnboardingStep } from '@/store/onboardingStore'
import { checkRouteProtection } from '@/utils/onboardingHelpers'
import { toast } from 'sonner'

interface OnboardingRouteGuardProps {
  children: React.ReactNode
  path: string
  /**
   * If true, allows access even if onboarding is incomplete
   * Used for essential pages like profile, settings, etc.
   */
  bypassOnboarding?: boolean
  /**
   * Specific step this route belongs to
   * Used to mark step as in-progress when accessed
   */
  onboardingStep?: OnboardingStep
}

/**
 * OnboardingRouteGuard
 * 
 * Protects routes during the onboarding process by:
 * 1. Checking if the user has completed prerequisite steps
 * 2. Redirecting to the next required step if prerequisites aren't met
 * 3. Marking the current step as in-progress when accessed
 * 4. Allowing bypass for essential routes
 * 
 * @example
 * ```tsx
 * <OnboardingRouteGuard path="/services" onboardingStep={OnboardingStep.SERVICES}>
 *   <ServicesPage />
 * </OnboardingRouteGuard>
 * ```
 */
export const OnboardingRouteGuard: React.FC<OnboardingRouteGuardProps> = ({
  children,
  path,
  bypassOnboarding = false,
  onboardingStep
}) => {
  const location = useLocation()
  const user = useAuthStore(state => state.user)
  const {
    isOnboardingActive,
    hasSkippedOnboarding,
    markStepInProgress,
    currentStep,
    setCurrentStep
  } = useOnboardingStore()

  // Check route protection
  const protection = useMemo(() => {
    return checkRouteProtection(path)
  }, [path])

  // Mark step as in-progress when accessing the route
  useEffect(() => {
    if (
      onboardingStep &&
      isOnboardingActive &&
      !hasSkippedOnboarding &&
      protection.canAccess
    ) {
      markStepInProgress(onboardingStep)
      
      // Update current step if not already set
      if (currentStep !== onboardingStep) {
        setCurrentStep(onboardingStep)
      }
    }
  }, [
    onboardingStep,
    isOnboardingActive,
    hasSkippedOnboarding,
    protection.canAccess,
    markStepInProgress,
    currentStep,
    setCurrentStep
  ])

  // Don't apply onboarding restrictions if:
  // 1. User is not logged in (handled by auth guard)
  // 2. Onboarding is not active
  // 3. User has skipped onboarding
  // 4. Route has bypass flag
  if (!user || !isOnboardingActive || hasSkippedOnboarding || bypassOnboarding) {
    return <>{children}</>
  }

  // Check if user can access this route
  if (!protection.canAccess) {
    // Show toast notification about blocked access
    if (protection.reason && !location.state?.fromRedirect) {
      toast.error(protection.reason, {
        duration: 4000,
        position: 'top-center'
      })
    }

    // Redirect to the required step
    return (
      <Navigate
        to={protection.redirectTo || '/edit-profile'}
        state={{
          fromRedirect: true,
          blockedRoute: path,
          message: protection.reason,
          requiresCompletion: protection.requiresCompletion
        }}
        replace
      />
    )
  }

  // Allow access
  return <>{children}</>
}

/**
 * OnboardingStepRoute
 * 
 * Specialized wrapper for onboarding step routes
 * Automatically configures the guard with the step information
 * 
 * @example
 * ```tsx
 * <OnboardingStepRoute step={OnboardingStep.PROFILE} path="/edit-profile">
 *   <EditProfilePage />
 * </OnboardingStepRoute>
 * ```
 */
interface OnboardingStepRouteProps {
  children: React.ReactNode
  step: OnboardingStep
  path: string
}

export const OnboardingStepRoute: React.FC<OnboardingStepRouteProps> = ({
  children,
  step,
  path
}) => {
  return (
    <OnboardingRouteGuard path={path} onboardingStep={step}>
      {children}
    </OnboardingRouteGuard>
  )
}

/**
 * ProtectedRoute
 * 
 * General route protection wrapper that blocks access until onboarding is complete
 * Use this for routes that should only be accessible after onboarding
 * 
 * @example
 * ```tsx
 * <ProtectedRoute path="/budgets" requiresOnboarding>
 *   <BudgetsPage />
 * </ProtectedRoute>
 * ```
 */
interface ProtectedRouteProps {
  children: React.ReactNode
  path: string
  requiresOnboarding?: boolean
}

export const ProtectedRoute: React.FC<ProtectedRouteProps> = ({
  children,
  path,
  requiresOnboarding = true
}) => {
  const user = useAuthStore(state => state.user)
  const {
    isOnboardingActive,
    hasSkippedOnboarding,
    isOnboardingComplete,
    getNextAvailableStep,
    steps
  } = useOnboardingStore()

  // Don't apply restrictions if user is not logged in
  if (!user) {
    return <>{children}</>
  }

  // Don't apply restrictions if:
  // 1. Onboarding is not active
  // 2. User has skipped onboarding
  // 3. Route doesn't require onboarding
  if (!isOnboardingActive || hasSkippedOnboarding || !requiresOnboarding) {
    return <>{children}</>
  }

  // Check if onboarding is complete
  if (!isOnboardingComplete()) {
    const nextStep = getNextAvailableStep()
    const redirectRoute = nextStep ? steps[nextStep].route : '/edit-profile'

    toast.warning('Por favor, completa tu perfil antes de acceder a esta sección', {
      duration: 4000,
      position: 'top-center'
    })

    return (
      <Navigate
        to={redirectRoute}
        state={{
          fromRedirect: true,
          blockedRoute: path,
          message: 'Debes completar el proceso de configuración inicial'
        }}
        replace
      />
    )
  }

  // Allow access if onboarding is complete
  return <>{children}</>
}
