import { Modals } from '@/components'
import moment from 'moment'
import { useTranslation } from 'react-i18next'
import { useEffect } from 'react'

interface InvitationDetails {
  id: number
  band_name: string
  is_expired: boolean
  email: string
  status: string
  message: string
  expires_at: string
  responded_at: string | null
  sent_at: string
  music_project: number
  invited_user: number
  inviter: number
}

interface InvitationDetailsModalProps {
  isOpen: boolean
  onClose: () => void
  invitation: InvitationDetails | null
  isLoading: boolean
}

const InvitationDetailsModal: React.FC<InvitationDetailsModalProps> = ({
  isOpen,
  onClose,
  invitation,
  isLoading
}) => {
  const { t, i18n } = useTranslation('common')
  
  useEffect(() => {
    // Set moment locale based on i18n language
    // Register Spanish locale if needed
    if (i18n.language === 'es') {
      moment.updateLocale('es', {
        relativeTime: {
          future: 'en %s',
          past: 'hace %s',
          s: 'unos segundos',
          ss: '%d segundos',
          m: 'un minuto',
          mm: '%d minutos',
          h: 'una hora',
          hh: '%d horas',
          d: 'un día',
          dd: '%d días',
          M: 'un mes',
          MM: '%d meses',
          y: 'un año',
          yy: '%d años'
        }
      })
    }
    moment.locale(i18n.language)
  }, [i18n.language])

  const getStatusBadge = (status: string, isExpired: boolean) => {
    if (isExpired) {
      return (
        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">
          {t('members.invitations.status.expired')}
        </span>
      )
    }
    
    switch (status) {
      case 'in_process':
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
            {t('members.invitations.status.pending')}
          </span>
        )
      case 'accepted':
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
            {t('members.invitations.status.accepted')}
          </span>
        )
      case 'rejected':
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
            {t('members.invitations.status.rejected')}
          </span>
        )
      default:
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
            {status}
          </span>
        )
    }
  }

  return (
    <Modals.InfoModal
      title={t('members.invitations.modal.title')}
      isOpen={isOpen}
      onClose={onClose}
    >
      {isLoading ? (
        <div className="flex items-center justify-center py-8">
          <div className="w-8 h-8 border-4 border-teal-500 border-t-transparent rounded-full animate-spin"></div>
        </div>
      ) : invitation ? (
        <div className="space-y-4">
          {/* Status and Expiration Warning */}
          <div className="flex items-center justify-between">
            {getStatusBadge(invitation.status, invitation.is_expired)}
            {invitation.is_expired && (
              <span className="text-xs text-red-600 font-medium">
                ⚠️ {t('members.invitations.modal.expired')}
              </span>
            )}
          </div>

          {/* Invitation Details */}
          <div className="space-y-3">
            <div>
              <label className="text-sm font-medium text-gray-700">
                {t('members.invitations.modal.bandName')}
              </label>
              <p className="text-sm text-gray-900 mt-1">{invitation.band_name}</p>
            </div>

            <div>
              <label className="text-sm font-medium text-gray-700">
                {t('members.invitations.modal.email')}
              </label>
              <p className="text-sm text-gray-900 mt-1">{invitation.email}</p>
            </div>

            <div>
              <label className="text-sm font-medium text-gray-700">
                {t('members.invitations.modal.message')}
              </label>
              <p className="text-sm text-gray-900 mt-1 bg-gray-50 p-3 rounded border border-gray-200">
                {invitation.message || t('members.invitations.modal.noMessage')}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium text-gray-700">
                  {t('members.invitations.modal.sentAt')}
                </label>
                <p className="text-sm text-gray-900 mt-1">
                  {moment(invitation.sent_at).fromNow()}
                </p>
              </div>

              <div>
                <label className="text-sm font-medium text-gray-700">
                  {t('members.invitations.modal.expiresAt')}
                </label>
                <p className={`text-sm mt-1 ${invitation.is_expired ? 'text-red-600 font-medium' : 'text-gray-900'}`}>
                  {moment(invitation.expires_at).fromNow()}
                </p>
              </div>
            </div>

            {invitation.responded_at && (
              <div>
                <label className="text-sm font-medium text-gray-700">
                  {t('members.invitations.modal.respondedAt')}
                </label>
                <p className="text-sm text-gray-900 mt-1">
                  {moment(invitation.responded_at).fromNow()}
                </p>
              </div>
            )}
          </div>

          {/* Close Button */}
          <div className="flex justify-end pt-4 border-t border-gray-200">
            <button
              onClick={onClose}
              className="px-4 py-2 bg-gray-200 text-gray-700 rounded hover:bg-gray-300 transition"
            >
              {t('members.invitations.modal.close')}
            </button>
          </div>
        </div>
      ) : (
        <div className="text-center py-8 text-gray-500">
          {t('members.invitations.modal.noData')}
        </div>
      )}
    </Modals.InfoModal>
  )
}

export default InvitationDetailsModal
