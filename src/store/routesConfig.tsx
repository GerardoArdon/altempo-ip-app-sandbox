import { Navigate, RouteObject } from 'react-router-dom'
import { RouteConfig } from '@/types'
import { UserActions } from '@/enums/userActions.enum'
import OrganizerIcon from '@assets/icons/organizer.svg?react'
import ReferralsIcon from '@assets/icons/referrals.svg?react'
import MembersIcon from '@assets/icons/members.svg?react'
import InstrumentsIcon from '@assets/icons/instruments.svg?react'
import CalendarIcon from '@assets/icons/calendar.svg?react'
import ServicesIcon from '@assets/icons/services.svg?react'
import AvailabilityIcon from '@assets/icons/availability.svg?react'
import BudgetsIcon from '@assets/icons/budgets.svg?react'
import MembershipIcon from '@assets/icons/membership.svg?react'
import ContractsIcon from '@assets/icons/contracts.svg?react'
import LogoutIcon from '@assets/icons/logout.svg?react'
import SupportIcon from '@assets/icons/support.svg?react'
import SettingsIcon from '@assets/icons/settings.svg?react'
import MusicsIcon from '@assets/icons/musics-icon.svg?react'
import EventsIcon from '@assets/icons/events-icon.svg?react'
import UserIcon from '@assets/icons/referido-icon.svg?react'
import RouteController from '@/pages/RouteController'
import { moduleToLoadTypes } from '@/pages/pagesConfig'
import StepsRoot from '@/contexts/StepsRoot'
import MessageDotsIcon from '@assets/icons/message-dots.svg?react'

const { ATP_HIDDEN_ROUTES } = atpenv

export const routeConfigs: RouteConfig[] = [
  {
    path: '/welcome',
    page: 'welcome',
    title: 'Bienvenido',
    menuActive: 'welcome',
    layout: 'empty',
    isPublic: true,
    isFunctionality: false,
  },
  {
    path: '/profile',
    page: 'profile',
    title: 'Mi Perfil',
    menuActive: 'profile',
    layout: 'side-menu',
    icon: UserIcon,
    isPublic: false,
    isFunctionality: false,
    requiredPermissions: [UserActions.read]
  },
  {
    path: '/profiles',
    page: 'music-project-profiles',
    title: 'Todos los Perfiles',
    menuActive: 'music-project-profiles',
    layout: 'side-menu',
    icon: UserIcon,
    isPublic: false,
    isFunctionality: true,
    requiredPermissions: [UserActions.read]
  },
  {
    path: '/members',
    page: 'members',
    title: 'Miembros',
    menuActive: 'members',
    layout: 'side-menu',
    icon: MembersIcon,
    isPublic: false,
    requiredPermissions: [UserActions.read]
  },
  {
    path: '/instruments',
    page: 'instruments',
    title: 'Instrumentos',
    menuActive: 'instruments',
    layout: 'side-menu',
    icon: InstrumentsIcon,
    isPublic: false,
    requiredPermissions: [UserActions.read]
  },
  {
    path: '/calendar',
    page: 'calendar',
    title: 'Calendario',
    menuActive: 'calendar',
    layout: 'side-menu',
    icon: CalendarIcon,
    isPublic: false,
    isFunctionality: true, // BETA PHASE
    requiredPermissions: [UserActions.read]
  },
  {
    path: '/services',
    page: 'services',
    title: 'Servicios',
    menuActive: 'services',
    layout: 'side-menu',
    icon: ServicesIcon,
    isPublic: false,
    isFunctionality: false, // BETA PHASE
    requiredPermissions: [UserActions.read]
  },
  {
    path: '/services/new',
    page: 'new-services',
    title: 'Nuevo Servicio',
    menuActive: 'services',
    layout: 'side-menu',
    icon: ServicesIcon,
    isPublic: false,
    isFunctionality: true, // BETA PHASE
    requiredPermissions: [UserActions.read]
  },
  {
    path: '/services/:id/edit',
    page: 'edit-service',
    title: 'Editar Servicio',
    menuActive: 'services',
    layout: 'side-menu',
    icon: ServicesIcon,
    isPublic: false,
    isFunctionality: true,
    requiredPermissions: [UserActions.read]
  },
  {
    path: '/services/display/:musicProjectId',
    page: 'service-display',
    title: 'Ver Servicios',
    menuActive: 'services',
    layout: 'side-menu',
    isPublic: true,
    isFunctionality: true,
    allowWhenIsAuthenticated: true
  },
  {
    path: '/services/display',
    page: 'service-display',
    title: 'Mis Servicios',
    menuActive: 'services',
    layout: 'side-menu',
    isPublic: false,
    isFunctionality: true,
    requiredPermissions: [UserActions.read]
  },
  {
    path: '/availability',
    page: 'availability',
    title: 'Disponibilidad',
    menuActive: 'availability',
    layout: 'side-menu',
    icon: AvailabilityIcon,
    isPublic: false,
    isFunctionality: false, // BETA PHASE
    requiredPermissions: [UserActions.read]
  },
  {
    path: '/budgets',
    page: 'budgets',
    title: 'Presupuestos',
    menuActive: 'budgets',
    layout: 'side-menu',
    icon: BudgetsIcon,
    isPublic: false,
    isFunctionality: true, // BETA PHASE
    requiredPermissions: [UserActions.read]
  },
  {
    path: '/membership',
    page: 'membership',
    title: 'Membresía',
    menuActive: 'membership',
    layout: 'side-menu',
    icon: MembershipIcon,
    isPublic: false,
    isFunctionality: true, // BETA PHASE
    requiredPermissions: [UserActions.read]
  },
  {
    path: '/contracts',
    page: 'contracts',
    title: 'Contratos',
    menuActive: 'contracts',
    layout: 'side-menu',
    icon: ContractsIcon,
    isPublic: false,
    isFunctionality: true, // BETA PHASE
    requiredPermissions: [UserActions.read]
  },
  {
    path: '/logout',
    page: 'logout',
    title: 'Cerrando sesión',
    menuActive: 'logout',
    layout: 'empty',
    icon: LogoutIcon,
    isPublic: false,
    isFunctionality: true,
    requiredPermissions: [UserActions.read]
  },
  {
    path: '/not-authorized',
    page: 'not-authorized',
    title: 'Página no autorizada',
    menuActive: 'not-authorized',
    layout: 'empty',
    isPublic: false,
    isFunctionality: true
  },
  {
    path: '*',
    page: 'not-found',
    title: 'Página no encontrada',
    menuActive: 'not-found',
    layout: 'empty',
    isPublic: true,
    isFunctionality: true,
    allowWhenIsAuthenticated: true
  },
  {
    path: '/profile',
    page: 'profile',
    title: 'Perfil',
    menuActive: 'profile',
    layout: 'side-menu',
    icon: SettingsIcon,
    isPublic: false,
    isFunctionality: true,
    requiredPermissions: [UserActions.read]
  },
  {
    path: '/profile/musician/:musicProjectId',
    page: 'musician-public-profile',
    title: 'Perfil de Músico',
    menuActive: 'musician-public-profile',
    layout: 'side-menu',
    icon: SettingsIcon,
    isPublic: true,
    isFunctionality: true,
    allowWhenIsAuthenticated: true
  },
  {
    path: '/referrals',
    page: 'referrals',
    title: 'Referencias',
    menuActive: 'referrals',
    layout: 'side-menu',
    icon: ReferralsIcon,
    isPublic: false,
    isFunctionality: true,
    requiredPermissions: [UserActions.read]
  },
  {
    path: '/reset-password',
    page: 'reset-password',
    title: 'Restablecer contraseña',
    menuActive: 'reset-password',
    layout: 'empty',
    isPublic: true,
    allowWhenIsAuthenticated: false
  },
  {
    path: '/server-error',
    page: 'server-error',
    title: 'Error del servidor',
    menuActive: 'server-error',
    layout: 'empty',
    isPublic: true,
    allowWhenIsAuthenticated: true
  },
  {
    path: '/signin',
    page: 'signin',
    title: 'Inicio de sesión',
    menuActive: 'signin',
    layout: 'empty',
    isPublic: true,
    allowWhenIsAuthenticated: false
  },
  {
    path: '/signup',
    page: 'signup',
    title: 'Registro',
    menuActive: 'signup',
    layout: 'empty',
    isPublic: true,
    allowWhenIsAuthenticated: false
  },
  {
    path: '/student-waitlist',
    page: 'student-waitlist',
    title: 'Lista de Espera - Estudiantes',
    menuActive: 'student-waitlist',
    layout: 'empty',
    isPublic: true,
    isFunctionality: true,
    allowWhenIsAuthenticated: true
  },
  {
    path: '/support',
    page: 'support',
    title: 'Soporte',
    menuActive: 'support',
    layout: 'side-menu',
    icon: SupportIcon,
    isPublic: false,
    isFunctionality: true,
    requiredPermissions: [UserActions.read]
  },
  {
    path: '/verify-email',
    page: 'verify-email',
    title: 'Verificar correo',
    menuActive: 'verify-email',
    layout: 'empty',
    isPublic: true,
    allowWhenIsAuthenticated: true
  },
  {
    path: '/verify-email-check',
    page: 'verify-email-check',
    title: 'Verificar correo',
    menuActive: 'verify-email-check',
    layout: 'empty',
    isPublic: false,
    isFunctionality: true,
    allowWhenIsAuthenticated: true
  },
  {
    path: '/music',
    page: 'music',
    title: 'Bienvenido',
    menuActive: 'music',
    layout: 'side-menu',
    icon: OrganizerIcon,
    isPublic: false,
    isFunctionality: true,
    requiredPermissions: [UserActions.read]
  },
  {
    path: '/talent-hunter',
    page: 'talent-hunter',
    title: 'Bienvenido',
    menuActive: 'talent-hunter',
    layout: 'side-menu',
    icon: SettingsIcon,
    isPublic: false,
    isFunctionality: true,
    requiredPermissions: [UserActions.read]
  },
  {
    path: '/signup-client',
    page: 'signup-client',
    title: 'Cliente',
    menuActive: 'signup-client',
    layout: 'side-menu',
    icon: OrganizerIcon,
    isPublic: false,
    isFunctionality: true,
    requiredPermissions: [UserActions.read]
  },
  {
    path: '/signup-client-update',
    page: 'signup-client-update',
    title: 'Cliente',
    menuActive: 'signup-client-update',
    layout: 'side-menu',
    icon: OrganizerIcon,
    isPublic: false,
    isFunctionality: true,
    requiredPermissions: [UserActions.read]
  },
  {
    path: '/signup-music',
    page: 'signup-music',
    title: 'Music',
    menuActive: 'signup-music',
    layout: 'empty',
    icon: OrganizerIcon,
    isPublic: true,
    isFunctionality: false
  },
  {
    path: '/complete-profile',
    page: 'complete-profile',
    title: 'Complete profile',
    menuActive: 'complete-profile',
    layout: 'empty',
    icon: OrganizerIcon,
    isPublic: false,
    isFunctionality: true,
    requiredPermissions: [UserActions.read]
  },
  {
    path: '/musician-profile-type',
    page: 'musician-profile-type',
    title: 'Tipo de Perfil de Músico',
    menuActive: 'musician-profile-type',
    layout: 'empty',
    isPublic: false,
    isFunctionality: true,
    requiredPermissions: [UserActions.read]
  },
  {
    path: '/order',
    page: 'order',
    title: 'Order Id',
    menuActive: 'order',
    layout: 'side-menu',
    icon: SettingsIcon,
    isPublic: false,
    isFunctionality: true,
    requiredPermissions: [UserActions.read]
  },
  {
    path: '/musics',
    page: 'musics',
    title: 'Musicos',
    menuActive: 'musics',
    layout: 'side-menu',
    icon: MusicsIcon,
    isPublic: false,
    requiredPermissions: [UserActions.read]
  },
  {
    path: '/payment',
    page: 'payment',
    title: 'Pago',
    menuActive: 'payment',
    layout: 'side-menu',
    icon: SettingsIcon,
    isPublic: false,
    isFunctionality: true,
    requiredPermissions: [UserActions.read]
  },
  {
    path: '/suscription',
    page: 'suscription',
    title: 'Suscriptions',
    menuActive: 'suscription',
    layout: 'side-menu',
    icon: SettingsIcon,
    isPublic: false,
    isFunctionality: true,
    requiredPermissions: [UserActions.read]
  },
  {
    path: '/events',
    page: 'events',
    title: 'Mis eventos',
    menuActive: 'events',
    layout: 'side-menu',
    icon: EventsIcon,
    isPublic: false,
    requiredPermissions: [UserActions.read]
  },
  {
    path: '/edit-profile',
    page: 'edit-profile',
    title: 'Editar Perfil',
    menuActive: 'edit-profile',
    layout: 'side-menu',
    icon: SettingsIcon,
    isPublic: false,
    isFunctionality: true,
    requiredPermissions: [UserActions.read]
  },
  {
    path: '/feedback',
    page: 'feedback',
    title: 'Feedback',
    menuActive: 'feedback',
    layout: 'side-menu',
    icon: MessageDotsIcon,
    isPublic: false,
    isFunctionality: true,
    requiredPermissions: [UserActions.read]
  }
]

export const getRouteConfig = (page: moduleToLoadTypes) =>
  routeConfigs.find((routeConfig) => routeConfig.page === page)!

const createRouteElement = (routeConfig: RouteConfig) => {
  return <RouteController routeConfig={routeConfig} />
}

export const isRouteHidden = (route: RouteConfig, hiddenRoutes: string[]) =>
  hiddenRoutes.some((hiddenRoute) => route.path.includes(hiddenRoute))

export const availableRoutes = routeConfigs.filter((routeConfig) => {
  const hiddenRoutes = (ATP_HIDDEN_ROUTES?.split(',') ?? []).filter(
    (route) => route !== ''
  )

  return !isRouteHidden(routeConfig, hiddenRoutes)
})

export const routes: RouteObject[] = [
  {
    path: '/',
    Component: StepsRoot,
    children: [
      { index: true, element: <Navigate to="/welcome" /> },
      ...availableRoutes.map((routeConfig) => ({
        path: routeConfig.path,
        element: createRouteElement(routeConfig)
      }))
    ]
  }
]
