/**
 * EXAMPLE: How to use the new notification system
 * 
 * This file demonstrates the proper usage of the migrated notification system
 * with frontend-based translations using React i18next.
 */

import React from 'react'
import { useTranslation } from 'react-i18next'
import { Notification } from '@/types'
import { getNotificationText, getNotificationIcon, formatRelativeTime } from '@/utils/notifications'

// Example 1: Basic notification rendering
export const BasicNotificationExample: React.FC<{ notification: Notification }> = ({ notification }) => {
  const { t } = useTranslation('notifications')
  
  // Get translated title and message with interpolated values
  const title = t(`${notification.type}.title`, {
    defaultValue: 'Notificación',
    ...notification.values,
  })
  
  const message = t(`${notification.type}.message`, {
    defaultValue: '',
    ...notification.values,
  })
  
  return (
    <div className="notification">
      <h4>{title}</h4>
      <p>{message}</p>
      {notification.detail && <p className="detail">{notification.detail}</p>}
      <span>{formatRelativeTime(notification.created_at)}</span>
    </div>
  )
}

// Example 2: Using utility functions
export const NotificationWithUtilsExample: React.FC<{ notification: Notification }> = ({ notification }) => {
  const { t } = useTranslation('notifications')
  
  const title = getNotificationText(notification, t, 'title')
  const message = getNotificationText(notification, t, 'message')
  const action = getNotificationText(notification, t, 'action')
  const icon = getNotificationIcon(notification.type)
  
  return (
    <div className="notification-with-utils">
      <span className="icon">{icon}</span>
      <div>
        <h4>{title}</h4>
        <p>{message}</p>
        <button>{action}</button>
      </div>
    </div>
  )
}

// Example 3: Band invitation notification
export const BandInvitationExample = () => {
  // Simulated notification from backend
  const notification: Notification = {
    id: 123,
    type: 'INVITE_BAND_MEMBER' as any,
    user: 456,
    redirect_link: '/invitations/789',
    values: {
      band_name: 'The Rock Stars',
      owner_name: 'John Doe',
      invitation_id: '789',
    },
    detail: "We'd love to have you join us!",
    read: false,
    created_at: '2024-12-05T10:30:00Z',
  }
  
  const { t } = useTranslation('notifications')
  
  // Spanish: "John Doe te invitó a unirte a The Rock Stars"
  // English: "John Doe invited you to join The Rock Stars"
  const message = t('INVITE_BAND_MEMBER.message', {
    owner_name: notification.values.owner_name,
    band_name: notification.values.band_name,
  })
  
  return (
    <div>
      <p>{message}</p>
      {notification.detail && <p className="italic">{notification.detail}</p>}
    </div>
  )
}

// Example 4: Order notification
export const OrderNotificationExample = () => {
  const notification: Notification = {
    id: 456,
    type: 'TALENT_RECOMMENDED' as any,
    user: 789,
    redirect_link: '/order?id=12345',
    values: {
      order_number: '12345',
    },
    read: false,
    created_at: '2024-12-05T14:00:00Z',
  }
  
  const { t } = useTranslation('notifications')
  
  // Spanish: "Encontramos músicos para la orden #12345"
  // English: "We found musicians for order #12345"
  const message = t('TALENT_RECOMMENDED.message', {
    order_number: notification.values.order_number,
  })
  
  return (
    <div>
      <p>{message}</p>
      <a href={notification.redirect_link}>Ver Músicos</a>
    </div>
  )
}

// Example 5: Language switching
export const LanguageSwitcherExample = () => {
  const { i18n } = useTranslation()
  
  const changeLanguage = (lang: string) => {
    i18n.changeLanguage(lang)
    // All notifications will automatically re-render with new language
  }
  
  return (
    <div className="language-switcher">
      <button onClick={() => changeLanguage('es')}>Español</button>
      <button onClick={() => changeLanguage('en')}>English</button>
    </div>
  )
}

// Example 6: Handling missing translations gracefully
export const SafeNotificationExample: React.FC<{ notification: Notification }> = ({ notification }) => {
  const { t } = useTranslation('notifications')
  
  // Always provide defaultValue to handle missing translations
  const title = t(`${notification.type}.title`, {
    defaultValue: notification.title || 'Nueva Notificación',
    ...notification.values,
  })
  
  const message = t(`${notification.type}.message`, {
    defaultValue: notification.message || 'Tienes una nueva notificación',
    ...notification.values,
  })
  
  return (
    <div>
      <h4>{title}</h4>
      <p>{message}</p>
    </div>
  )
}

// Example 7: Migration compatibility - handling both old and new formats
export const MigrationCompatibleExample: React.FC<{ notification: Notification }> = ({ notification }) => {
  const { t } = useTranslation('notifications')
  
  // Try to get from translation first, fall back to legacy fields
  const title = t(`${notification.type}.title`, {
    defaultValue: notification.title || 'Notificación',
    ...notification.values,
  })
  
  const message = t(`${notification.type}.message`, {
    defaultValue: notification.message || '',
    ...notification.values,
  })
  
  // Handle both new values.invitation_id and legacy value field
  const invitationId = notification.values?.invitation_id || notification.value
  
  return (
    <div>
      <h4>{title}</h4>
      <p>{message}</p>
      {invitationId && <p>Invitation ID: {invitationId}</p>}
    </div>
  )
}

/**
 * EXPECTED BACKEND RESPONSE FORMAT
 * 
 * The backend should send notifications in this format:
 */
export const BACKEND_RESPONSE_EXAMPLE = {
  results: [
    {
      id: 123,
      type: 'INVITE_BAND_MEMBER',
      user: 456,
      redirect_link: '/invitations/789',
      values: {
        band_name: 'The Rock Stars',
        owner_name: 'John Doe',
        invitation_id: '789',
      },
      detail: "We'd love to have you join us!",
      read: false,
      created_at: '2024-12-05T10:30:00Z',
      // Legacy fields (optional, for backward compatibility)
      title: '',
      message: '',
    },
    {
      id: 124,
      type: 'TALENT_RECOMMENDED',
      user: 456,
      redirect_link: '/order?id=12345',
      values: {
        order_number: '12345',
      },
      read: false,
      created_at: '2024-12-05T14:00:00Z',
      title: '',
      message: '',
    },
  ],
  count: 2,
  next: null,
  previous: null,
}

/**
 * TRANSLATION FILE STRUCTURE
 * 
 * Translation files should follow this structure:
 * src/locales/es/notifications.json
 * src/locales/en/notifications.json
 * 
 * {
 *   "NOTIFICATION_TYPE": {
 *     "title": "Título con {{variable}}",
 *     "message": "Mensaje con {{otra_variable}}",
 *     "action": "Texto del botón"
 *   }
 * }
 */
