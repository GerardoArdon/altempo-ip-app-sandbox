/* eslint-disable @typescript-eslint/no-non-null-asserted-optional-chain */
import React, { useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import cn from 'classnames'
import { RouteConfig, User } from '@/types'
import ControlCenter from '../ProfileManagement/ControlCenter'
import { overlayStyles, sidebarStyles } from './styles'
import { Buttons, LanguageSwitcher } from '..'
import { useAuthStore } from '@/store/authStore'

// Icons
import NotificationIcon from '@assets/icons/notification.svg?react'
import OrganizerIcon from '@assets/icons/organizer.svg?react'

import AltempoIcon from '@assets/icons/altempo.svg?react'
import SettingsIcon from '@assets/icons/settings.svg?react'
import BurgerButton from './BurgerButton'
import { getPermissionsByAccountType, isMusicProjectOwner, isGroupMusicProject } from '@/utils/profileUtils'
import { useTranslation } from 'react-i18next'

type Props = {
  user: User | null
  mainMenuItems: RouteConfig[]
  bottomMenuItems: RouteConfig[]
  onShowModal: () => void
  unreadNotifications?: number
}

const rolesRoutes = {
  "TALENT_HUNTER": '/talent-hunter',
  "MUSICIAN": '/music',
  "STUDENT": '/student'
}

const Sidebar: React.FC<Props> = ({ user, mainMenuItems, onShowModal, unreadNotifications = 0 }) => {
  const navigate = useNavigate()
  const [isOpen, setIsOpen] = useState(false)
  const [showControlCenter, setShowControlCenter] = useState(false)
  const setMusicProjectId = useAuthStore((state) => state.setMusicProjectId)
  const setUser = useAuthStore((state) => state.setUser)
  const musicProjectId = useAuthStore((state) => state.musicProjectId)

  const toggleSidebar = () => setIsOpen(!isOpen)
  const closeSidebar = () => setIsOpen(false)

  const { t } = useTranslation(['functionality', 'common'])

  const onClickOption = () => {
    if (window.innerWidth < 1024) {
      closeSidebar()
    }
  }

  return (
    <>
      <BurgerButton onClick={toggleSidebar} isOpen={isOpen} />
      {isOpen && <div className={overlayStyles} onClick={closeSidebar} />}

      <aside
        className={cn(sidebarStyles, {
          'is-open': isOpen
        })}
      >
        <div className="top-bar items-center gap-2">
          <div className="logo">
            <AltempoIcon />
          </div>
          <div className="actions">
            <Buttons.IconButton
              className="notification-button"
              type="button"
              onClick={onShowModal}
            >
              {unreadNotifications > 0 && (
                <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] flex items-center justify-center bg-[#FF360A] text-white text-[10px] font-bold rounded-full px-1 z-10">
                  {unreadNotifications > 10 ? '+10' : unreadNotifications}
                </span>
              )}
              <NotificationIcon />
            </Buttons.IconButton>
          </div>
          <div className="hidden md:block">
            <LanguageSwitcher variant="icon-only" />
          </div>
        </div>

        <nav className="menu-section">
          <NavLink
            className="menu-item"
            to={user?.accountType ? `${rolesRoutes[user.accountType]}` : '/'}
          >
            <OrganizerIcon className="icon" />
            <span>{t('functionality:sideBarTabs.dashboard')}</span>
          </NavLink>
        </nav>

        {/* <nav className="menu-section">
          <h4 className="section-name">ATAJOS</h4>
          <NavLink to="/calendar" className="menu-item">
            <span className="item-name">Calendario</span>
          </NavLink>
          <NavLink to="/availability" className="menu-item">
            <span className="item-name">Disponibilidad</span>
          </NavLink>
          <NavLink to="/contracts" className="menu-item">
            <span className="item-name">Contratos</span>
          </NavLink>
        </nav> */}

        {/* Main Menu */}
        <nav className="menu-section main-menu">
          <h4 className="section-name">{t('functionality:sideBarGroups.mainMenu').toUpperCase()}</h4>
          {mainMenuItems.map((item) => (
            <NavLink
              key={item.title}
              to={item.path}
              className="menu-item"
              onClick={onClickOption}
            >
              {item.icon && <item.icon className="icon" />}
              <span className="text-sm">{t(`functionality:sideBarTabs.${item.page}`)}</span>
            </NavLink>
          ))}
        </nav>

        {/* User Profile */}
        {user && (
          <nav className="menu-section">
            <button
              className="menu-item profile-menu w-full flex items-center gap-2 focus:outline-none"
              type="button"
              onClick={() => setShowControlCenter(true)}
            >
                {user?.music_project?.find((p) => p.id === musicProjectId)?.profile_image ? (
                  <img src={user.music_project.find((p) => p.id === musicProjectId)?.profile_image!} alt={user.name} className="w-10 h-10 rounded-full object-cover" />
                ) : (user.name ? user.name[0] : '?')}
              <div className="username flex-1 text-left">
                <span className="name block font-medium">{user.name}</span>
                <span className="email block text-xs text-gray-500">{user.email || user?.music_project?.find((p) => p.id === musicProjectId)?.name}</span>
              </div>
              <div className="settings-icon">
                <SettingsIcon />
              </div>
            </button>
          </nav>
        )}
      </aside>
      {/* Floating ControlCenter menu rendered at root level for proper overlay */}
      {user && (
        <ControlCenter
          user={{
            name: user.name,
            avatar: user?.music_project?.find((p) => p.id === musicProjectId)?.profile_image!,
            mainProject: user?.music_project?.find((p) => p.project_type?.name === 'INDIVIDUAL')?.name
          }}
          profiles={(user.music_project || []).filter((p) => p.id !== musicProjectId).map((p: any) => ({
            id: p.id,
            name: p.name,
            avatar: p.profile_image,
            type: p.project_type?.name
          }))}
          onProfileSelect={(id) => {
            // change permissions for the user in the current music project
            const isGroupProject = isGroupMusicProject(user, id)
            const isProjectOwner = isMusicProjectOwner(user, id)
            const newPermissions = getPermissionsByAccountType(
              user.accountType, 
              !isProjectOwner,
              isGroupProject,
            )
            setUser(user, newPermissions)
            setMusicProjectId(id)
            setShowControlCenter(false)
            window.location.reload()
          }}
          // TODO: finish implementing additional functionality for the ControlCenter component
          onShowAllProfiles={() => navigate('/profiles')}
          onSettings={() => { }}
          onSupport={() => { }}
          onLogout={() => { }}
          open={showControlCenter}
          onClose={() => setShowControlCenter(false)}
          currentMusicProject={user?.music_project?.find((p) => p.id === musicProjectId) || null}
        />
      )}
    </>
  )
}

export default Sidebar
