import { FC, useEffect, useState } from 'react'
import { Modals, Buttons } from '@/components'
import { useTranslation } from 'react-i18next'
import { useSearchParams } from 'react-router-dom'
import { api } from '@/services/apiService'
import { isSuccessStatusCode } from '@/utils/apiUtils'
import { toast } from 'react-hot-toast'
import { useAuthStore } from '@/store/authStore'
import { AccountTypes } from '@/enums/accountTypes.enum'

interface CheckinReviewProps {
    isOpen: boolean
    onClose: () => void
    orderCode: string
}

interface ChecklistItemResponse {
    response_id: number
    music_project_id?: number
    user_id?: number
    user_name?: string
    type: 'music_project' | 'other_id'
    value_boolean?: boolean
    responded_at?: string
}

interface ChecklistItem {
    item_id: number
    item_name: string
    music_project_ids: number[]
    other_ids?: number[]
    item_data_type: string
    sort: number
    responses?: ChecklistItemResponse[]
}

type CheckinStatus = 'pending' | 'completed'

interface CheckinActivity {
    id: number
    name: string
    status: CheckinStatus
    sort: number
    music_project_ids: number[]
    other_ids: number[]
    item_data_type: string
    responses: ChecklistItemResponse[]
}

const CheckinReview: FC<CheckinReviewProps> = ({ isOpen, onClose, orderCode }) => {
    const { t } = useTranslation(['common'])
    const [searchParams, setSearchParams] = useSearchParams()
    const [checkinActivities, setCheckinActivities] = useState<CheckinActivity[]>([])
    const [loading, setLoading] = useState(true)
    const [completingId, setCompletingId] = useState<number | null>(null)
    const user = useAuthStore((state) => state.user)
    const musicProjectId = useAuthStore((state) => state.musicProjectId)
    const isMusician = user?.accountType === AccountTypes.MUSICIAN

    const handleClose = () => {
        const newParams = new URLSearchParams(searchParams)
        newParams.delete('view')
        setSearchParams(newParams)
        onClose()
    }

    const fetchCheckinActivities = async () => {
        try {
            setLoading(true)
            const response = await api.get<ChecklistItem[]>(`/admin/orders/${orderCode}/checklist/assign/`)
            const checklistItems = response?.data ?? []

            const activities: CheckinActivity[] = checklistItems.map((item) => {
                const responses = item.responses || []
                const isCompleted = responses.some(r => r.value_boolean === true)
                return {
                    id: item.item_id,
                    name: item.item_name,
                    status: (isCompleted ? 'completed' : 'pending') as CheckinStatus,
                    sort: item.sort,
                    music_project_ids: item.music_project_ids || [],
                    other_ids: item.other_ids || [],
                    item_data_type: item.item_data_type,
                    responses
                }
            })

            const sortedActivities = activities.sort((a, b) => a.sort - b.sort)
            setCheckinActivities(sortedActivities)
        } catch (error) {
            console.error('Error fetching checkin activities:', error)
        } finally {
            setLoading(false)
        }
    }

    const handleCompleteChecklist = async (activityId: number) => {
        const activity = checkinActivities.find(a => a.id === activityId)
        const myResponse = activity?.responses.find(r => r.music_project_id === musicProjectId)
        if (!myResponse) return

        try {
            setCompletingId(activityId)
            const response = await api.patch(
                `/api/orders/${encodeURIComponent(orderCode)}/checklist/${myResponse.response_id}/`,
                { is_complete: true }
            )
            if (isSuccessStatusCode(response.status)) {
                const pendingCount = checkinActivities.filter(a => a.status === 'pending').length
                const isLastItem = pendingCount === 1

                setCheckinActivities(prev =>
                    prev.map(a =>
                        a.id === activityId
                            ? { ...a, status: 'completed' as CheckinStatus }
                            : a
                    )
                )
                toast.success(isLastItem
                    ? t('common:notificacions.checklistCompleted', 'Checklist completado')
                    : t('common:notificacions.checklistItemCompleted'))

                if (isLastItem) {
                    setTimeout(() => window.location.reload(), 1200)
                }
            } else {
                toast.error(t('common:notificacions.checklistItemError'))
            }
        } catch {
            toast.error(t('common:notificacions.checklistItemError'))
        } finally {
            setCompletingId(null)
        }
    }

    useEffect(() => {
        if (isOpen && orderCode) {
            fetchCheckinActivities()
        }
    }, [isOpen, orderCode])

    const getResponseLabel = (r: ChecklistItemResponse): string => {
        return r.user_name || `ID ${r.music_project_id || r.user_id}`
    }

    const getStatusColor = (status: CheckinStatus) => {
        switch (status) {
            case 'completed':
                return 'bg-green-100 text-green-700 border-green-300'
            case 'pending':
                return 'bg-gray-100 text-gray-600 border-gray-300'
        }
    }

    const getStatusText = (status: CheckinStatus) => {
        switch (status) {
            case 'completed':
                return t('common:status.completed')
            case 'pending':
                return t('common:status.pending')
        }
    }

    return (
        <Modals.InfoModal
            title={t('common:events.aside.checkin.title')}
            isOpen={isOpen}
            onClose={handleClose}
            style="!max-w-[90%] md:!max-w-[60vw]"
        >
            <p className="text-base mb-4 text-gray-600">
                {t('common:events.aside.checkin.description')}
            </p>

            {loading ? (
                <div className="flex justify-center items-center py-10">
                    <span className="text-gray-500">{t('common:loading', 'Cargando...')}</span>
                </div>
            ) : checkinActivities.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-10">
                    <span className="text-gray-400 text-lg mb-2">
                        {t('common:events.aside.checkin.empty', 'Aún no han asignado items al checklist.')}
                    </span>
                </div>
            ) : (
                <div className="overflow-y-auto max-h-[60vh] w-full">
                    <div className="space-y-3">
                        {checkinActivities.map((activity, index) => (
                            <div
                                key={activity.id}
                                className="flex flex-col sm:flex-row sm:items-center sm:justify-between p-3 sm:p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors gap-3"
                            >
                                <div className="flex items-center gap-3 sm:gap-4 flex-1">
                                    <div className={`flex items-center justify-center w-8 h-8 sm:w-10 sm:h-10 rounded-full font-bold text-base sm:text-lg flex-shrink-0 ${getStatusColor(activity.status)}`}>
                                        {index + 1}
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <p className="font-medium text-gray-900 text-sm sm:text-base">
                                            {activity.name}
                                        </p>
                                        {activity.responses.length > 0 && (
                                            <div className="flex flex-wrap items-center gap-2 mt-1">
                                                {activity.responses.map(r => (
                                                    <div key={r.response_id} className="flex items-center gap-1" title={getResponseLabel(r)}>
                                                        <div className="w-5 h-5 rounded-full flex items-center justify-center bg-gray-200">
                                                            <span className="text-[8px] text-gray-500">
                                                                {getResponseLabel(r)?.charAt(0)}
                                                            </span>
                                                        </div>
                                                        <span className="text-xs text-gray-500">{getResponseLabel(r)}</span>
                                                    </div>
                                                ))}
                                            </div>
                                        )}
                                    </div>
                                </div>
                                <div className="flex items-center gap-2 justify-end sm:justify-start">
                                    <span className={`px-2 sm:px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(activity.status)}`}>
                                        {getStatusText(activity.status)}
                                    </span>
                                    {isMusician && activity.status === 'pending' && musicProjectId && activity.music_project_ids.includes(musicProjectId) && (
                                        <Buttons.DefaultButton
                                            className="!bg-[#36DCDC] !px-3 !py-1.5 !text-xs"
                                            onClick={() => handleCompleteChecklist(activity.id)}
                                            disabled={completingId === activity.id}
                                            isLoading={completingId === activity.id}
                                        >
                                            <span className="text-[#023939] font-semibold">
                                                {t('common:buttons.markComplete')}
                                            </span>
                                        </Buttons.DefaultButton>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            <div className="w-full pt-4 mt-4 border-t border-gray-200">
                <div className="flex justify-end">
                    <Buttons.DefaultButton
                        className="!bg-[#36DCDC] !px-5"
                        type="button"
                        onClick={handleClose}
                    >
                        <span className="text-[#023939]">{t('common:buttons.close')}</span>
                    </Buttons.DefaultButton>
                </div>
            </div>
        </Modals.InfoModal>
    )
}

export default CheckinReview
