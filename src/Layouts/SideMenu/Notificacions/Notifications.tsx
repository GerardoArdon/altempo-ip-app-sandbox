import { useEffect, useCallback } from 'react'
import { Modals, Spinner } from '@/components'
import NotificationItem from './components/NotificationItem'

interface NotificationsHook {
    notifications: any[]
    unreadCount: number
    isLoading: boolean
    error: string | null
    markAsRead: (id: number) => Promise<void>
    markAllAsRead: () => Promise<void>
    clearError: () => void
    fetchNotifications: (filters?: any) => Promise<void>
}

interface PropsModalNotification {
    isVisibleModal: boolean
    onCloseModal: () => void
    notificationsHook: NotificationsHook
}

const ModalNotifications = ({
    isVisibleModal,
    onCloseModal,
    notificationsHook
}: PropsModalNotification) => {
    const {
        notifications,
        unreadCount,
        isLoading,
        error,
        markAsRead,
        markAllAsRead,
        clearError,
        fetchNotifications
    } = notificationsHook

    const handleInvitationResponse = useCallback((_invitationId: number, _action: 'accept' | 'decline') => {
        fetchNotifications()
    }, [fetchNotifications])

    useEffect(() => {
        if (!isVisibleModal && error) {
            clearError()
        }
    }, [isVisibleModal, error, clearError])

    return (
        <Modals.InfoModal
            isOpen={isVisibleModal}
            onClose={onCloseModal}
            title="Notificaciones"
            style="!max-w-[95vw] md:!max-w-[480px]"
        >
            {/* Sub-header */}
            <div className="flex justify-between items-center mb-4">
                <span className="text-sm text-gray-500">
                    {unreadCount > 0
                        ? `${unreadCount} sin leer`
                        : 'Todo al día'}
                </span>
                {unreadCount > 0 && (
                    <button
                        onClick={markAllAsRead}
                        className="text-xs font-semibold text-main-500 hover:text-main-400 transition-colors"
                    >
                        Marcar todas como leídas
                    </button>
                )}
            </div>

            {/* Scrollable list */}
            <div className="overflow-y-auto max-h-[60vh] -mx-5 scrollbar-purple">
                {isLoading && notifications.length === 0 ? (
                    <div className="flex justify-center items-center py-16">
                        <Spinner />
                    </div>
                ) : error ? (
                    <div className="text-center py-12 px-5">
                        <p className="text-error-500 text-sm mb-3">{error}</p>
                        <button
                            onClick={clearError}
                            className="text-sm font-medium text-main-500 hover:text-main-400"
                        >
                            Reintentar
                        </button>
                    </div>
                ) : notifications.length === 0 ? (
                    <div className="flex flex-col items-center justify-center py-12 px-5">
                        <div className="w-14 h-14 rounded-2xl bg-main-100 flex items-center justify-center mb-3">
                            <svg className="w-7 h-7 text-main-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                            </svg>
                        </div>
                        <p className="text-gray-500 text-sm">No tienes notificaciones</p>
                    </div>
                ) : (
                    <div>
                        {notifications.map(notification => (
                            <NotificationItem
                                key={notification.id}
                                notification={notification}
                                onMarkAsRead={markAsRead}
                                onInvitationResponse={handleInvitationResponse}
                                onNavigate={onCloseModal}
                            />
                        ))}
                    </div>
                )}
            </div>
        </Modals.InfoModal>
    )
}

export default ModalNotifications
