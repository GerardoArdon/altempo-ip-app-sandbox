import React, { useState, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { Spinner } from '@/components'
import { Notification, InvitationStatus } from '@/types'
import { MusicProjectInvitation } from '@/types/musicProject.model'
import { useInvitations } from '@/hooks'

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

interface InvitationNotificationProps {
  notification: Notification
  onMarkAsRead: (notificationId: number) => void
  onInvitationResponse: (invitationId: number, action: 'accept' | 'decline') => void
  onUpdateNotification?: (notificationId: number, updates: Partial<Notification>) => void
}

const InvitationNotification: React.FC<InvitationNotificationProps> = ({
  notification,
  onMarkAsRead,
  onInvitationResponse,
  onUpdateNotification
}) => {
  const { t } = useTranslation('notifications')
  const [expanded, setExpanded] = useState(false)
  const [invitationDetails, setInvitationDetails] = useState<MusicProjectInvitation | null>(null)
  const [loadingDetails, setLoadingDetails] = useState(false)
  
  const { 
    isProcessing, 
    error, 
    acceptInvitation, 
    declineInvitation, 
    getInvitationDetails,
    clearError 
  } = useInvitations()

  const isInvitation = notification.type === 'INVITE_BAND_MEMBER'
  
  // Get invitation_id from values object (new structure) or fallback to value (legacy)
  const invitationId = notification.values?.invitation_id 
    ? parseInt(notification.values.invitation_id) 
    : (notification.value ? parseInt(notification.value) : null)
  
  // Use the invitation_status from the notification (from backend)
  const invitationStatus = notification.invitation_status || InvitationStatus.INPROCESS
  const isInProcess = invitationStatus === InvitationStatus.INPROCESS
  const isAccepted = invitationStatus === InvitationStatus.ACCEPTED
  const isCanceled = invitationStatus === InvitationStatus.CANCELED

  // Get translated strings with interpolated values
  const title = t(`${notification.type}.title`, {
    defaultValue: notification.title || 'Invitación a Banda',
    ...notification.values,
  })
  
  const message = t(`${notification.type}.message`, {
    defaultValue: notification.message || '',
    ...notification.values,
  })

  const loadInvitationDetails = async () => {
    if (!invitationId || invitationDetails) return
    
    setLoadingDetails(true)
    const details = await getInvitationDetails(invitationId)
    if (details) {
      setInvitationDetails(details)
    }
    setLoadingDetails(false)
  }

  const handleExpand = () => {
    if (!expanded && isInvitation) {
      loadInvitationDetails()
    }
    setExpanded(!expanded)
    
    // Mark as read when expanded
    if (!notification.read) {
      onMarkAsRead(notification.id)
    }
  }

  const handleAccept = async () => {
    if (!invitationId || isProcessing || !isInProcess) {
      return
    }
    
    
    const success = await acceptInvitation(invitationId)
    
    
    if (success) {
      // Update notification status in memory immediately
      if (onUpdateNotification) {
        onUpdateNotification(notification.id, { 
          invitation_status: InvitationStatus.ACCEPTED,
          read: true 
        })
      }
      onInvitationResponse(invitationId, 'accept')
      onMarkAsRead(notification.id)
      setExpanded(false)
    }
  }

  const handleDecline = async () => {
    if (!invitationId || isProcessing || !isInProcess) {
      return
    }
    
    
    const success = await declineInvitation(invitationId)
    
    
    if (success) {
      // Update notification status in memory immediately
      if (onUpdateNotification) {
        onUpdateNotification(notification.id, { 
          invitation_status: InvitationStatus.CANCELED,
          read: true 
        })
      }
      onInvitationResponse(invitationId, 'decline')
      onMarkAsRead(notification.id)
      setExpanded(false)
    }
  }

  const handleQuickAccept = async (e: React.MouseEvent) => {
    e.stopPropagation()
    if (!invitationId || isProcessing || !isInProcess) {
      return
    }
    
    
    const success = await acceptInvitation(invitationId)
    
    
    if (success) {
      if (onUpdateNotification) {
        onUpdateNotification(notification.id, { 
          invitation_status: InvitationStatus.ACCEPTED,
          read: true 
        })
      }
      onInvitationResponse(invitationId, 'accept')
      onMarkAsRead(notification.id)
    }
  }

  const handleQuickDecline = async (e: React.MouseEvent) => {
    e.stopPropagation()
    if (!invitationId || isProcessing || !isInProcess) {
      return
    }
    
    
    const success = await declineInvitation(invitationId)
    
    
    if (success) {
      if (onUpdateNotification) {
        onUpdateNotification(notification.id, { 
          invitation_status: InvitationStatus.CANCELED,
          read: true 
        })
      }
      onInvitationResponse(invitationId, 'decline')
      onMarkAsRead(notification.id)
    }
  }

  const handleViewDetails = (e: React.MouseEvent) => {
    e.stopPropagation()
    handleExpand()
  }

  useEffect(() => {
    if (error) {
      // Auto-clear error after 5 seconds
      const timer = setTimeout(clearError, 5000)
      return () => clearTimeout(timer)
    }
  }, [error, clearError])

  if (!isInvitation) {
    // Regular notification
    return (
      <div 
        className={`p-3 border rounded-lg cursor-pointer transition-colors ${
          notification.read 
            ? 'bg-gray-50 border-gray-200' 
            : 'bg-blue-50 border-blue-200'
        }`}
        onClick={() => !notification.read && onMarkAsRead(notification.id)}
      >
        <div className="flex justify-between items-start gap-3">
          <div className="flex-1 min-w-0">
            <h4 className="font-medium text-gray-900 text-sm truncate">
              {notification.title}
            </h4>
            <p className="text-xs text-gray-600 mt-1 line-clamp-2">
              {notification.message}
            </p>
            <span className="text-xs text-gray-400 mt-2 block">
              {formatDate(notification.created_at)}
            </span>
          </div>
          {!notification.read && (
            <div className="w-2 h-2 bg-blue-500 rounded-full flex-shrink-0 mt-1"></div>
          )}
        </div>
      </div>
    )
  }

  // Invitation notification
  return (
    <div className={`relative border rounded-lg transition-all duration-200 ${
      notification.read 
        ? 'bg-gray-50 border-gray-200' 
        : 'bg-violet-50 border-violet-200'
    } ${expanded ? 'ring-2 ring-violet-200' : ''}`}>
      
      {/* Status Badge - Top Left Corner */}
      {isAccepted && (
        <div className="absolute -top-2 -left-2 w-6 h-6 bg-green-500 rounded-full flex items-center justify-center z-10 border-2 border-white">
          <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
          </svg>
        </div>
      )}
      
      {isCanceled && (
        <div className="absolute -top-2 -left-2 w-6 h-6 bg-red-500 rounded-full flex items-center justify-center z-10 border-2 border-white">
          <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
          </svg>
        </div>
      )}
      
      {/* Compact View */}
      <div 
        className="p-3 cursor-pointer"
        onClick={handleExpand}
      >
        <div className="flex justify-between items-start gap-3">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <h4 className="font-medium text-gray-900 text-sm truncate flex-1">
                {title}
              </h4>
              <span className="text-xs px-2 py-1 bg-purple-100 text-purple-700 rounded whitespace-nowrap flex-shrink-0">
                {t('_common.invitation_badge')}
              </span>
            </div>
            <p className="text-xs text-gray-600 mt-1 line-clamp-2">
              {message}
            </p>
            {notification.detail && (
              <p className="text-xs text-gray-500 mt-1 italic">
                {notification.detail}
              </p>
            )}
            <span className="text-xs text-gray-400 mt-2 block">
              {formatDate(notification.created_at)}
            </span>
          </div>
          <div className="flex items-center gap-2 flex-shrink-0">
            {!notification.read && (
              <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
            )}
            <svg 
              className={`w-4 h-4 text-gray-400 transition-transform ${expanded ? 'rotate-180' : ''}`} 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </div>
        </div>

        {/* Quick Actions or Response Status (only show when not expanded) */}
        {!expanded && (
          <div className="flex gap-2 mt-3">
            {isInProcess ? (
              <>
                <button
                  onClick={handleQuickAccept}
                  disabled={isProcessing}
                  className={`flex-1 px-3 py-1.5 text-xs font-medium rounded-full transition-colors ${
                    isProcessing
                      ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                      : 'bg-violet-500 text-gray-100 hover:bg-violet-700'
                  }`}
                >
                  {isProcessing ? (
                    <div className="flex items-center justify-center gap-1">
                      <div className="w-3 h-3 border border-gray-400 border-t-transparent rounded-full animate-spin"></div>
                      <span>Procesando...</span>
                    </div>
                  ) : (
                    t('_common.accept')
                  )}
                </button>
                <button
                  onClick={handleQuickDecline}
                  disabled={isProcessing}
                  className={`flex-1 px-3 py-1.5 text-xs font-medium rounded-full transition-colors ${
                    isProcessing
                      ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                      : 'border border-violet-600 text-violet-700 hover:bg-gray-100'
                  }`}
                >
                  {isProcessing ? (
                    <div className="flex items-center justify-center gap-1">
                      <div className="w-3 h-3 border border-gray-400 border-t-transparent rounded-full animate-spin"></div>
                      <span>Procesando...</span>
                    </div>
                  ) : (
                    t('_common.decline')
                  )}
                </button>
              </>
            ) : (
              <div className="flex items-center justify-between w-full">
                <div className="flex items-center gap-2">
                  {isAccepted && (
                    <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full font-medium flex items-center gap-1">
                      <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                      {t('_common.invitation_accepted_badge')}
                    </span>
                  )}
                  {isCanceled && (
                    <span className="bg-red-100 text-red-800 text-xs px-2 py-1 rounded-full font-medium flex items-center gap-1">
                      <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                      </svg>
                      {t('_common.invitation_declined_badge')}
                    </span>
                  )}
                </div>
                <button
                  onClick={handleViewDetails}
                  className="px-3 py-1 text-xs font-medium text-gray-600 border border-gray-300 rounded hover:bg-gray-50 transition-colors"
                >
                  {t('_common.view_details')}
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Expanded View */}
      {expanded && (
        <div className="px-3 pb-3 border-t border-gray-200">
          {loadingDetails ? (
            <div className="flex justify-center py-4">
              <Spinner size="sm" />
            </div>
          ) : invitationDetails ? (
            <div className="space-y-3 mt-3">
              {/* Band Information */}
              <div className="bg-white rounded-lg p-3 border">
                <h5 className="font-medium text-gray-900 mb-2">{t('_common.band_info')}</h5>
                <div className="space-y-1">
                  <p className="text-sm"><span className="font-medium">{t('_common.band')}:</span> {invitationDetails.band_name}</p>
                  <p className="text-sm"><span className="font-medium">{t('_common.status')}:</span> 
                    <span className={`ml-1 px-2 py-0.5 rounded text-xs ${
                      invitationDetails.status === 'pending' 
                        ? 'bg-yellow-100 text-yellow-700' 
                        : invitationDetails.status === 'accepted'
                        ? 'bg-green-100 text-green-700'
                        : 'bg-red-100 text-red-700'
                    }`}>
                      {invitationDetails.status === 'pending' ? t('_common.pending') : 
                       invitationDetails.status === 'accepted' ? t('_common.accepted') : t('_common.declined')}
                    </span>
                  </p>
                  <p className="text-sm"><span className="font-medium">{t('_common.expires')}:</span> {formatDate(invitationDetails.expires_at)}</p>
                </div>
                
                {invitationDetails.message && (
                  <div className="mt-3 p-2 bg-gray-50 rounded text-sm">
                    <span className="font-medium">{t('_common.message')}:</span>
                    <p className="mt-1">{invitationDetails.message}</p>
                  </div>
                )}
              </div>

              {/* Error Display */}
              {error && (
                <div className="bg-red-50 border border-red-200 rounded-lg p-3">
                  <p className="text-red-700 text-sm">{error}</p>
                </div>
              )}

              {/* Action Buttons or Response Status */}
              {isInProcess && invitationDetails.status === 'pending' && !invitationDetails.is_expired ? (
                <div className="flex gap-3">
                  <button
                    onClick={handleAccept}
                    disabled={isProcessing}
                    className={`flex-1 px-4 py-2 text-sm font-medium rounded transition-colors flex items-center justify-center ${
                      isProcessing
                        ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                        : 'bg-violet-600 text-white hover:bg-violet-700'
                    }`}
                  >
                    {isProcessing ? (
                      <div className="flex items-center gap-2">
                        <div className="w-4 h-4 border-2 border-gray-400 border-t-transparent rounded-full animate-spin"></div>
                        {t('_common.accepting')}
                      </div>
                    ) : (
                      t('_common.accept_invitation')
                    )}
                  </button>
                  <button
                    onClick={handleDecline}
                    disabled={isProcessing}
                    className={`flex-1 px-4 py-2 text-sm font-medium rounded transition-colors flex items-center justify-center ${
                      isProcessing
                        ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                        : 'bg-red-600 text-white hover:bg-red-700'
                    }`}
                  >
                    {isProcessing ? (
                      <div className="flex items-center gap-2">
                        <div className="w-4 h-4 border-2 border-gray-400 border-t-transparent rounded-full animate-spin"></div>
                        {t('_common.declining')}
                      </div>
                    ) : (
                      t('_common.decline_invitation')
                    )}
                  </button>
                </div>
              ) : (
                <div className="text-center py-4">
                  {isAccepted && (
                    <div className="space-y-2">
                      <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto">
                        <svg className="w-6 h-6 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      </div>
                      <p className="text-sm font-medium text-green-800">{t('_common.invitation_accepted_title')}</p>
                      <p className="text-xs text-green-600">{t('_common.invitation_accepted_message')}</p>
                    </div>
                  )}
                  {isCanceled && (
                    <div className="space-y-2">
                      <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mx-auto">
                        <svg className="w-6 h-6 text-red-600" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                        </svg>
                      </div>
                      <p className="text-sm font-medium text-red-800">{t('_common.invitation_declined_title')}</p>
                      <p className="text-xs text-red-600">{t('_common.invitation_declined_message')}</p>
                    </div>
                  )}
                  {invitationDetails.is_expired && (
                    <div className="space-y-2">
                      <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center mx-auto">
                        <svg className="w-6 h-6 text-yellow-600" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                        </svg>
                      </div>
                      <p className="text-sm font-medium text-yellow-800">{t('_common.invitation_expired_title')}</p>
                      <p className="text-xs text-yellow-600">{t('_common.invitation_expired_message')}</p>
                    </div>
                  )}
                </div>
              )}
            </div>
          ) : (
            <div className="text-center py-4 text-gray-500 text-sm">
              {t('_common.error_loading_details')}
            </div>
          )}
        </div>
      )}
    </div>
  )
}

export default InvitationNotification
