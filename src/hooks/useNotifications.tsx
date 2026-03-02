import { useState, useEffect, useCallback, useRef } from 'react'
import { api } from '@/services/apiService'
import { Notification, NotificationsResponse, NotificationFilters } from '@/types'

interface UseNotificationsReturn {
  notifications: Notification[]
  unreadCount: number
  isLoading: boolean
  error: string | null
  fetchNotifications: (filters?: NotificationFilters) => Promise<void>
  markAsRead: (notificationId: number) => Promise<void>
  markAllAsRead: () => Promise<void>
  updateNotification: (notificationId: number, updates: Partial<Notification>) => void
  clearError: () => void
}

const POLLING_INTERVAL = 60000 // 1 minute in milliseconds

const useNotifications = (
  enablePolling: boolean = true,
  filters?: NotificationFilters
): UseNotificationsReturn => {
  const [notifications, setNotifications] = useState<Notification[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const intervalRef = useRef<NodeJS.Timeout | null>(null)
  const lastEventIdRef = useRef<number | undefined>(undefined)

  const buildQueryParams = useCallback((customFilters?: NotificationFilters) => {
    const params = new URLSearchParams()
    
    const activeFilters = { ...filters, ...customFilters }
    
    if (activeFilters.last_event_id !== undefined) {
      params.append('last_event_id', activeFilters.last_event_id.toString())
    }
    
    if (activeFilters.notification_type) {
      params.append('notification_type', activeFilters.notification_type)
    }
    
    return params.toString()
  }, [filters])

  const fetchNotifications = useCallback(async (customFilters?: NotificationFilters) => {
    try {
      setIsLoading(true)
      setError(null)
      
      const queryParams = buildQueryParams(customFilters)
      const url = `/notifications/${queryParams ? `?${queryParams}` : ''}`
      
      const response = await api.get<NotificationsResponse>(url)
      
      if (response.data) {
        const newNotifications = response.data.results || []
        
        // If we're polling and have existing notifications, merge them
        if (customFilters?.last_event_id && notifications.length > 0) {
          setNotifications(prev => {
            const merged = [...newNotifications, ...prev]
            const unique = merged.filter((notification, index, self) => 
              index === self.findIndex(n => n.id === notification.id)
            )
            return unique.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
          })
        } else {
          setNotifications(newNotifications)
        }
        
        // Update last event ID for future polling
        if (newNotifications.length > 0) {
          const latestId = Math.max(...newNotifications.map(n => n.id))
          lastEventIdRef.current = latestId
        }
      }
    } catch (err: any) {
      console.error('Error fetching notifications:', err)
      setError(err.response?.data?.message || 'Error al cargar las notificaciones')
    } finally {
      setIsLoading(false)
    }
  }, [buildQueryParams, notifications.length])

  const markAsRead = useCallback(async (notificationId: number) => {
    try {
      await api.patch(`/api/notifications/${notificationId}/`, { read: true })
      
      setNotifications(prev => 
        prev.map(notification => 
          notification.id === notificationId 
            ? { ...notification, read: true }
            : notification
        )
      )

      // TODO: CHECK REDIRECTION LINKS HERE TOO

      // // Use redirect_link for navigation if available
      // const notification = notifications.find(item => item.id === notificationId)
      // if (notification?.redirect_link) {
      //   window.location.href = notification.redirect_link
      // }

    } catch (err: any) {
      console.error('Error marking notification as read:', err)
      setError(err.response?.data?.message || 'Error al marcar como leída')
    }
  }, [notifications])

  const markAllAsRead = useCallback(async () => {
    try {
      await api.patch('/notifications/mark-all-read/', {})
      
      setNotifications(prev => 
        prev.map(notification => ({ ...notification, read: true }))
      )
    } catch (err: any) {
      console.error('Error marking all notifications as read:', err)
      setError(err.response?.data?.message || 'Error al marcar todas como leídas')
    }
  }, [])

  const updateNotification = useCallback((notificationId: number, updates: Partial<Notification>) => {
    setNotifications(prev => 
      prev.map(notification => 
        notification.id === notificationId 
          ? { ...notification, ...updates }
          : notification
      )
    )
  }, [])

  const clearError = useCallback(() => {
    setError(null)
  }, [])

  // Calculate unread count
  const unreadCount = notifications.filter(n => !n.read).length

  // Initial fetch
  useEffect(() => {
    fetchNotifications()
  }, []) // Only run on mount

  // Setup polling
  useEffect(() => {
    if (!enablePolling) return

    const startPolling = () => {
      intervalRef.current = setInterval(() => {
        // Use last event ID for incremental updates
        const pollingFilters = lastEventIdRef.current 
          ? { ...filters, last_event_id: lastEventIdRef.current }
          : filters
        
        fetchNotifications(pollingFilters)
      }, POLLING_INTERVAL)
    }

    // Start polling after initial fetch is complete
    if (notifications.length >= 0) {
      startPolling()
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
        intervalRef.current = null
      }
    }
  }, [enablePolling, filters, fetchNotifications, notifications.length])

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
      }
    }
  }, [])

  return {
    notifications,
    unreadCount,
    isLoading,
    error,
    fetchNotifications,
    markAsRead,
    markAllAsRead,
    updateNotification,
    clearError
  }
}

export default useNotifications