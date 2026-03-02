import { NotificationTypes } from '@/enums/notificationTypes.enum'

export enum InvitationStatus {
  INPROCESS = 'in_process',
  ACCEPTED = 'accepted', 
  CANCELED = 'canceled'
}

export interface Notification {
  id: number
  type: NotificationTypes
  user: number
  redirect_link: string
  values: Record<string, any>
  detail?: string
  read: boolean
  created_at: string
  // Deprecated fields (kept for backward compatibility during migration)
  title?: string
  message?: string
  // Legacy fields
  user_id?: number
  metadata?: Record<string, any>
  value?: string
  invitation_status?: InvitationStatus
}

export interface NotificationsResponse {
  results: Notification[]
  count: number
  next: string | null
  previous: string | null
}

export interface NotificationFilters {
  last_event_id?: number
  notification_type?: NotificationTypes
}
