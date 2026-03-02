import React from 'react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import { Notification } from '@/types'
import InvitationNotification from './InvitationNotification'

interface NotificationItemProps {
  notification: Notification
  onMarkAsRead: (notificationId: number) => void
  onInvitationResponse?: (invitationId: number, action: 'accept' | 'decline') => void
  onUpdateNotification?: (notificationId: number, updates: Partial<Notification>) => void
  onNavigate?: () => void
}

const formatDate = (dateString: string): string => {
  const date = new Date(dateString)
  const now = new Date()
  const diffInMs = now.getTime() - date.getTime()
  const diffInMinutes = Math.floor(diffInMs / (1000 * 60))
  const diffInHours = Math.floor(diffInMinutes / 60)
  const diffInDays = Math.floor(diffInHours / 24)

  if (diffInMinutes < 1) return 'Ahora'
  if (diffInMinutes < 60) return `Hace ${diffInMinutes} min`
  if (diffInHours < 24) return `Hace ${diffInHours} h`
  if (diffInDays < 7) return `Hace ${diffInDays} días`

  return date.toLocaleDateString('es-ES', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  })
}

const NotificationItem: React.FC<NotificationItemProps> = ({
  notification,
  onMarkAsRead,
  onInvitationResponse,
  onUpdateNotification,
  onNavigate
}) => {
  const { t } = useTranslation('notifications')
  const isInvitation = notification.type === 'INVITE_BAND_MEMBER'
  const hasLink = !!notification.redirect_link

  const notificationHref = hasLink
    ? notification.values?.order_number
      ? `${notification.redirect_link}${notification.redirect_link!.includes('?') ? '&' : '?'}id=${notification.values.order_number}`
      : notification.redirect_link!
    : undefined

  const handleInvitationResponse = (invitationId: number, action: 'accept' | 'decline') => {
    if (onInvitationResponse) {
      onInvitationResponse(invitationId, action)
    }
  }

  const handleClick = () => {
    if (!notification.read) {
      onMarkAsRead(notification.id)
    }
    if (hasLink) {
      onNavigate?.()
    }
  }

  if (isInvitation) {
    return (
      <div className="px-5 py-3">
        <InvitationNotification
          notification={notification}
          onMarkAsRead={onMarkAsRead}
          onInvitationResponse={handleInvitationResponse}
          onUpdateNotification={onUpdateNotification}
        />
      </div>
    )
  }

  const title = t(`${notification.type}.title`, {
    defaultValue: notification.title || 'Notificación',
    ...notification.values,
  })

  const message = t(`${notification.type}.message`, {
    defaultValue: notification.message || '',
    ...notification.values,
  })

  const itemClassName = `flex items-start gap-3 px-5 py-3 transition-colors border-b border-gray-100 last:border-b-0 ${
    hasLink ? 'hover:bg-main-50 active:bg-main-100 cursor-pointer' : 'hover:bg-gray-50'
  } ${!notification.read ? 'bg-main-50/50' : ''}`

  const content = (
    <>
      {/* Icon / Unread indicator */}
      <div className="flex-shrink-0 mt-0.5">
        {!notification.read ? (
          <div className="w-8 h-8 rounded-xl bg-main-200 flex items-center justify-center">
            <div className="w-2 h-2 rounded-full bg-main-500" />
          </div>
        ) : (
          <div className="w-8 h-8 rounded-xl bg-gray-100 flex items-center justify-center">
            <svg className="w-4 h-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
            </svg>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <h4 className={`text-sm leading-snug ${
          !notification.read
            ? 'font-semibold text-accent-950'
            : 'font-medium text-gray-600'
        }`}>
          {title}
        </h4>
        {message && (
          <p className="text-xs text-gray-500 mt-0.5 line-clamp-2 leading-relaxed">
            {message}
          </p>
        )}
        {notification.detail && (
          <p className="text-xs text-gray-400 mt-0.5 italic line-clamp-1">
            {notification.detail}
          </p>
        )}
        <span className="text-[11px] text-gray-400 mt-1.5 block">
          {formatDate(notification.created_at)}
        </span>
      </div>

      {/* Chevron for linked notifications */}
      {hasLink && (
        <div className="flex-shrink-0 self-center">
          <svg className="w-4 h-4 text-main-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </div>
      )}
    </>
  )

  if (hasLink && notificationHref) {
    return (
      <Link
        to={notificationHref}
        className={`${itemClassName} no-underline text-inherit`}
        onClick={handleClick}
      >
        {content}
      </Link>
    )
  }

  return (
    <div className={itemClassName} onClick={handleClick}>
      {content}
    </div>
  )
}

export default NotificationItem
