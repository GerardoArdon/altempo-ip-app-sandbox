import { RouteConfig } from './route.model'
import { ViewActionsPermissions } from './userProfile.model'

export interface LayoutDefaultProps {
  Component: React.ElementType
  routeConfig: RouteConfig
  className?: string
  routesWithPermissions?: RouteConfig[]
  userActionsInThisView?: ViewActionsPermissions
}
