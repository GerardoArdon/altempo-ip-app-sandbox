import { TFunction } from 'i18next'
import { Notification } from '@/types'
import { NotificationTypes } from '@/enums/notificationTypes.enum'

/**
 * Get translated text for a notification
 * @param notification - The notification object
 * @param t - The i18next translation function
 * @param key - The key to translate (title, message, or action)
 * @returns The translated string with interpolated values
 */
export const getNotificationText = (
  notification: Notification,
  t: TFunction,
  key: 'title' | 'message' | 'action'
): string => {
  return t(`${notification.type}.${key}`, {
    defaultValue: key === 'title' ? 'Notificación' : '',
    ...notification.values,
  })
}

/**
 * Get an icon/emoji for a notification type
 * @param type - The notification type
 * @returns An emoji string representing the notification type
 */
export const getNotificationIcon = (type: NotificationTypes): string => {
  const iconMap: Record<NotificationTypes, string> = {
    [NotificationTypes.INVITE_BAND_MEMBER]: '🎸',
    [NotificationTypes.INVITE_BAND_CONFIRMED]: '✅',
    [NotificationTypes.INVITE_BAND_DECLINED]: '❌',
    [NotificationTypes.VIDEO_APPROVED]: '🎬',
    [NotificationTypes.VIDEO_REJECTED]: '⛔',
    [NotificationTypes.TALENT_RECOMMENDED]: '⭐',
    [NotificationTypes.BRIEF_INITIATED]: '📝',
    [NotificationTypes.BRIEF_VALIDATED]: '✔️',
    [NotificationTypes.OBJECTIVE_SCORE_READY]: '🎯',
    [NotificationTypes.PLAN_SONORO_CREATED]: '🎵',
    [NotificationTypes.SCOUTING_INITIATED]: '🔍',
    [NotificationTypes.STRATEGY_ADJUSTMENT_REQUESTED]: '🔄',
    [NotificationTypes.TALENT_AVAILABILITY_CONFIRMED]: '✅',
    [NotificationTypes.CONTINUOUS_PLAN_OFFERED]: '📋',
    [NotificationTypes.MUSICIANS_CONFIRMED]: '🎵',
    [NotificationTypes.CONTINGENCY_PLAN_READY]: '🛡️',
    [NotificationTypes.PROGRESS_TRACKING_ACTIVE]: '📊',
    [NotificationTypes.EVENT_REMINDER_SENT]: '⏰',
    [NotificationTypes.POST_EVENT_SURVEY_SENT]: '📊',
    [NotificationTypes.EVENT_RESULTS_READY]: '📈',
    [NotificationTypes.BENCHMARKING_READY]: '📊',
    [NotificationTypes.CONTINUOUS_PLAN_READY]: '📋',
    [NotificationTypes.ROI_RECOMMENDATIONS_READY]: '💰',
    [NotificationTypes.SUBSCRIPTION_UPSELL]: '⬆️',
    [NotificationTypes.PROFILE_COMPLETED]: '👤',
  }
  
  return iconMap[type] || '🔔'
}

/**
 * Format a date relative to now (e.g., "2 hours ago")
 * @param dateString - ISO date string
 * @returns Formatted relative time string in Spanish
 */
export const formatRelativeTime = (dateString: string): string => {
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

/**
 * Check if a notification requires action
 * @param notification - The notification object
 * @returns True if the notification requires user action
 */
export const requiresAction = (notification: Notification): boolean => {
  const actionTypes: NotificationTypes[] = [
    NotificationTypes.INVITE_BAND_MEMBER,
    NotificationTypes.BRIEF_INITIATED,
    NotificationTypes.STRATEGY_ADJUSTMENT_REQUESTED,
    NotificationTypes.POST_EVENT_SURVEY_SENT,
  ]
  
  return actionTypes.includes(notification.type) && !notification.read
}

/**
 * Get priority level for a notification
 * @param type - The notification type
 * @returns Priority level (high, medium, low)
 */
export const getNotificationPriority = (type: NotificationTypes): 'high' | 'medium' | 'low' => {
  const highPriority: NotificationTypes[] = [
    NotificationTypes.EVENT_REMINDER_SENT,
    NotificationTypes.INVITE_BAND_MEMBER,
    NotificationTypes.STRATEGY_ADJUSTMENT_REQUESTED,
  ]
  
  const mediumPriority: NotificationTypes[] = [
    NotificationTypes.BRIEF_INITIATED,
    NotificationTypes.TALENT_RECOMMENDED,
    NotificationTypes.MUSICIANS_CONFIRMED,
    NotificationTypes.VIDEO_REJECTED,
  ]
  
  if (highPriority.includes(type)) return 'high'
  if (mediumPriority.includes(type)) return 'medium'
  return 'low'
}
