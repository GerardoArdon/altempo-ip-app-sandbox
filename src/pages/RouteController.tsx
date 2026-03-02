import { useEffect, useMemo, useState, useCallback } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '@/hooks'
import { getActionsByView, getOnlyAvailableItems } from '@/utils/profileUtils'
import { BaseLayouts } from '@/Layouts'
import { RouteConfig } from '@/types'
import { availableRoutes } from '@/store/routesConfig'
import getPageComponent, { moduleToLoadTypes } from './pagesConfig'
import { FullLoading } from '@/components'

const LAYOUTS = {
  empty: BaseLayouts.Empty,
  'side-menu': BaseLayouts.SideMenu,
  default: BaseLayouts.Empty
} as const
const EXCLUDED_PAGES: moduleToLoadTypes[] = ['logout']

const removeSlashes = (path: string): string => path.replace(/\//g, '')

// Function to match dynamic routes with parameters
const matchRoute = (routePath: string, currentPath: string): boolean => {
  // Handle exact matches first
  if (routePath === currentPath) return true
  
  // Handle dynamic routes with parameters
  const routeSegments = routePath.split('/')
  const currentSegments = currentPath.split('/')
  
  if (routeSegments.length !== currentSegments.length) return false
  
  return routeSegments.every((segment, index) => {
    // If segment starts with :, it's a parameter and should match any value
    if (segment.startsWith(':')) return true
    // Otherwise, it should match exactly
    return segment === currentSegments[index]
  })
}

// Function to find the matching route config for a path
const findMatchingRouteConfig = (currentPath: string): RouteConfig | undefined => {
  return availableRoutes.find(route => matchRoute(route.path, currentPath))
}

const RouteController: React.FC<{ routeConfig: RouteConfig }> = ({
  routeConfig
}) => {
  const location = useLocation()
  const navigate = useNavigate()
  const { isAuthorized, user, isLoading } = useAuth()
  const [hasError, setHasError] = useState(false)

  // For dynamic routes, we need to find the actual route config that matches
  const actualRouteConfig = useMemo(() => {
    const matchingConfig = findMatchingRouteConfig(location.pathname)
    return matchingConfig || routeConfig
  }, [location.pathname, routeConfig])

  const path = useMemo(
    () => removeSlashes(location.pathname) as moduleToLoadTypes,
    [location.pathname]
  )

  const isAuth = useMemo(() => isAuthorized(), [isAuthorized])
  const userPermissions = useMemo(
    () => user?.permissions ?? [],
    [user?.permissions]
  )

  const isValidRoute = useMemo(
    () => availableRoutes.some((route) => matchRoute(route.path, location.pathname)),
    [location.pathname]
  )

  const routesWithPermissions = useMemo(
    () =>
      getOnlyAvailableItems({
        userPermissions,
        items: availableRoutes,
        excludedPages: EXCLUDED_PAGES
      }),
    [userPermissions]
  )

  const userActionsInThisView = useMemo(
    () =>
      getActionsByView({
        userPermissions,
        view: actualRouteConfig.page as moduleToLoadTypes,
        excludedPages: EXCLUDED_PAGES
      }),
    [userPermissions, actualRouteConfig.page]
  )

  const handleUnhandledRejection = useCallback((event: any) => {
    console.error(
      `UNHANDLED PROMISE REJECTION: ${JSON.stringify(event.reason)}`,
      event
    )
    setHasError(true)
  }, [])

  const renderLayout = useCallback(
    (Component: React.FC, config: RouteConfig) => {
      const LayoutComponent = LAYOUTS[config.layout] || LAYOUTS.default
      return (
        <LayoutComponent
          Component={Component}
          routeConfig={config}
          routesWithPermissions={routesWithPermissions}
          userActionsInThisView={userActionsInThisView}
        />
      )
    },
    [routesWithPermissions, userActionsInThisView]
  )

  // Error handling setup
  useEffect(() => {
    if (!window.onunhandledrejection) {
      window.onunhandledrejection = handleUnhandledRejection
      return () => {
        window.onunhandledrejection = null
      }
    }
  }, [handleUnhandledRejection])

  // Authentication redirect
  useEffect(() => {
    if (!isLoading && !isAuth && !actualRouteConfig.isPublic && isValidRoute) {
      navigate('/signin')
    }
  }, [isLoading, isAuth, actualRouteConfig.isPublic, navigate, isValidRoute])

  // Authorization redirect
  useEffect(() => {
    if (
      !isLoading &&
      isAuth &&
      !userActionsInThisView.read &&
      actualRouteConfig.page !== 'not-authorized' &&
      isValidRoute
    ) {
      navigate('/not-authorized')
    }
  }, [
    isAuth,
    isLoading,
    isValidRoute,
    actualRouteConfig.page,
    userActionsInThisView.read,
    navigate
  ])

  // verificacion del usuario requerido
  useEffect(() => {
    if (isAuth && user && actualRouteConfig.page !== 'verify-email-check') {
      if (!user.verified) {
        navigate('/verify-email-check')
      }
    }
  }, [isAuth, actualRouteConfig.page, user, navigate])

  // Public route handling
  useEffect(() => {
    if (actualRouteConfig.isPublic && !['talent-hunter', 'music', 'student'].includes(actualRouteConfig.page as any)) {
      if (isAuth && !actualRouteConfig.allowWhenIsAuthenticated) {
        
        // Special handling for signin/signup pages - redirect to appropriate dashboard
        if (['signin', 'signup'].includes(actualRouteConfig.page as any)) {
          if (user) {
            const userAccountType = user.accountType
            
            if (userAccountType === 'MUSICIAN') {
              navigate('/music', { replace: true })
            } else if (userAccountType === 'TALENT_HUNTER') {
              navigate('/talent-hunter', { replace: true })
            } else {
              navigate('/profile', { replace: true })
            }
          }
          return
        }
        
        if (user) {
          const userAccountType = user.accountType
          
          if (userAccountType === 'MUSICIAN') {
            navigate('/music')
          } else if (userAccountType === 'TALENT_HUNTER') {
            navigate('/talent-hunter')
          } else {
            navigate('/not-authorized')
          }
        }
      }
    }
  }, [isAuth, actualRouteConfig.page, navigate, actualRouteConfig.allowWhenIsAuthenticated, actualRouteConfig.isPublic, user])

  if (hasError) {
    return renderLayout(getPageComponent('server-error'), actualRouteConfig)
  }

  if (isLoading) {
    return <FullLoading />
  }

  if (!isAuth && isValidRoute) {
    const publicRoutes = availableRoutes
      .filter((route) => route.isPublic)
      .map((route) => removeSlashes(route.path)) as moduleToLoadTypes[]

    if (publicRoutes.includes(path) || actualRouteConfig.isPublic) {
      return renderLayout(
        getPageComponent(actualRouteConfig.page as moduleToLoadTypes),
        actualRouteConfig
      )
    }
  }

  if (!isValidRoute) {
    return renderLayout(getPageComponent('not-found'), routeConfig)
  }

  return renderLayout(getPageComponent(actualRouteConfig.page as moduleToLoadTypes), actualRouteConfig)
}

export default RouteController
