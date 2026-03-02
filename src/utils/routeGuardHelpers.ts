import { OnboardingStep } from '@/store/onboardingStore'

/**
 * Route to Onboarding Step mapping
 * Maps route paths to their corresponding onboarding steps
 */
export const ROUTE_STEP_MAP: Record<string, OnboardingStep> = {
  '/edit-profile': OnboardingStep.PROFILE,
  '/instruments': OnboardingStep.INSTRUMENTS,
  '/services': OnboardingStep.SERVICES,
  '/availability': OnboardingStep.AVAILABILITY
}

/**
 * Routes that are part of the onboarding flow
 */
export const ONBOARDING_ROUTES = [
  '/edit-profile',
  '/instruments',
  '/services',
  '/availability'
]

/**
 * Routes that should bypass onboarding restrictions
 * These are essential routes that users should always be able to access
 */
export const BYPASS_ONBOARDING_ROUTES = [
  '/logout',
  '/support',
  '/not-authorized',
  '/not-found',
  '/server-error',
  '/verify-email',
  '/verify-email-check',
  '/signin',
  '/signup',
  '/reset-password',
  '/welcome'
]

/**
 * Routes that require completed onboarding
 * Users must finish onboarding before accessing these routes
 */
export const REQUIRES_ONBOARDING_ROUTES = [
  '/calendar',
  '/budgets',
  '/contracts',
  '/members',
  '/referrals',
  '/membership',
  '/events',
  '/musics',
  '/order',
  '/suscription',
  '/payment',
  '/feedback'
]

/**
 * Check if a route is part of the onboarding flow
 */
export const isOnboardingRoute = (path: string): boolean => {
  return ONBOARDING_ROUTES.includes(path)
}

/**
 * Check if a route should bypass onboarding restrictions
 */
export const shouldBypassOnboarding = (path: string): boolean => {
  return BYPASS_ONBOARDING_ROUTES.some(route => path.startsWith(route))
}

/**
 * Check if a route requires completed onboarding
 */
export const requiresCompletedOnboarding = (path: string): boolean => {
  return REQUIRES_ONBOARDING_ROUTES.some(route => path.startsWith(route))
}

/**
 * Get the onboarding step for a given route
 */
export const getStepForRoute = (path: string): OnboardingStep | null => {
  return ROUTE_STEP_MAP[path] || null
}

/**
 * Get route for a given onboarding step
 */
export const getRouteForStep = (step: OnboardingStep): string => {
  const entry = Object.entries(ROUTE_STEP_MAP).find(([_, s]) => s === step)
  return entry ? entry[0] : '/edit-profile'
}

/**
 * Check if current route should show onboarding widget
 */
export const shouldShowOnboardingWidget = (path: string): boolean => {
  // Don't show on public routes
  if (shouldBypassOnboarding(path)) {
    return false
  }

  // Show on onboarding routes
  if (isOnboardingRoute(path)) {
    return true
  }

  // Show on routes that require onboarding
  if (requiresCompletedOnboarding(path)) {
    return true
  }

  // Default: show widget
  return true
}

/**
 * Get user-friendly route name
 */
export const getRouteDisplayName = (path: string): string => {
  const routeNames: Record<string, string> = {
    '/edit-profile': 'Perfil',
    '/instruments': 'Instrumentos',
    '/services': 'Servicios',
    '/availability': 'Disponibilidad',
    '/calendar': 'Calendario',
    '/budgets': 'Presupuestos',
    '/contracts': 'Contratos',
    '/members': 'Miembros',
    '/referrals': 'Referencias',
    '/membership': 'Membresía',
    '/events': 'Eventos',
    '/musics': 'Músicos',
    '/order': 'Órdenes',
    '/payment': 'Pago',
    '/profile': 'Mi Perfil',
    '/feedback': 'Feedback'
  }

  return routeNames[path] || path
}
