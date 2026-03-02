import { Suspense, useEffect, useMemo } from 'react'
import cn from 'classnames'
import { LayoutDefaultProps } from '@/types'
import { FullLoading, Sidebar } from '@/components'
import { useAuth, useNotifications } from '@/hooks'
import styles from './styles'

import { Notifications } from './Notificacions'
import { useModal } from '@/components/hooks/useModal'
import { moduleToLoadTypes } from '@/pages/pagesConfig'

const BOTTOM_MENU_ROUTES: moduleToLoadTypes[] = ['support', 'logout']

const SideMenu: React.FC<LayoutDefaultProps> = ({
  Component,
  routeConfig,
  className,
  routesWithPermissions
}) => {
  const { user } = useAuth()
  const { isOpen, openModal, closeModal } = useModal()
  const notificationsHook = useNotifications(true)

  // Refresh notifications when tab regains focus
  useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.visibilityState === 'visible') {
        notificationsHook.fetchNotifications()
      }
    }
    document.addEventListener('visibilitychange', handleVisibilityChange)
    return () => document.removeEventListener('visibilitychange', handleVisibilityChange)
  }, [notificationsHook.fetchNotifications])

  const { bottomMenuItems, mainMenuItems } = useMemo(() => {
    if (!user) return { bottomMenuItems: [], mainMenuItems: [] }

    const filteredRoutes = routesWithPermissions?.filter((route) => {
      return (
        (!route.allowedAccounts || route.allowedAccounts.includes(user.accountType)) &&
        !route.isPublic
      )
    })

    const bottomItems = filteredRoutes?.filter(
      (route) => route.isFunctionality && BOTTOM_MENU_ROUTES.includes(route.page)
    )

    const mainItems = filteredRoutes?.filter(
      (route) =>
        !route.isFunctionality && !BOTTOM_MENU_ROUTES.includes(route.page)
    )

    return { bottomMenuItems: bottomItems, mainMenuItems: mainItems }
  }, [routesWithPermissions, user])

  return (
    <div className={cn('side-menu-layout', styles, className)}>
      <Sidebar
        user={user}
        mainMenuItems={mainMenuItems ?? []}
        onShowModal={openModal}
        bottomMenuItems={bottomMenuItems ?? []}
        unreadNotifications={notificationsHook.unreadCount}
      />
      <div className='w-full h-screen max-h-screen overflow-y-auto'>
        <Suspense fallback={<FullLoading />}>
          <Component {...routeConfig} />
        </Suspense>
      </div>
      <Notifications
        isVisibleModal={isOpen}
        onCloseModal={closeModal}
        notificationsHook={notificationsHook}
      />
    </div>
  )
}

export default SideMenu
