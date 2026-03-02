import { FunctionComponent, SVGProps } from 'react'
import { UserActions } from '@/enums/userActions.enum'
import { moduleToLoadTypes } from '@/pages/pagesConfig'

export type LayoutType = 'default' | 'empty' | 'side-menu'

export interface RouteConfig {
  allowedAccounts?: any
  path: string
  page: moduleToLoadTypes
  title: string
  menuActive: moduleToLoadTypes
  layout: LayoutType
  icon?: FunctionComponent<SVGProps<SVGSVGElement>>
  isPublic?: boolean
  isFunctionality?: boolean
  allowWhenIsAuthenticated?: boolean
  requiredPermissions?: UserActions[]
}
