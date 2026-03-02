import { useState, useEffect } from 'react'
import { Table } from '@/components'
import { api } from '@/services/apiService'
import { useAuthStore } from '@/store/authStore'
import toast from 'react-hot-toast'
import moment from 'moment'
import { useTranslation } from 'react-i18next'
import InvitationDetailsModal from './InvitationDetailsModal'
import { isMusicProjectOwner } from '@/utils/profileUtils'

interface PendingInvitation {
  id: number
  email: string
  status: string
  sent_at: string
  expires_at: string
}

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

interface PendingInvitationsTableProps {
  onInvitationDeleted?: () => void
}

const PendingInvitationsTable: React.FC<PendingInvitationsTableProps> = ({ 
  onInvitationDeleted 
}) => {
  const { t, i18n } = useTranslation('common')
  const { user, musicProjectId } = useAuthStore()
  
  const [invitations, setInvitations] = useState<PendingInvitation[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [currentPage, setCurrentPage] = useState(1)
  const [deletingId, setDeletingId] = useState<number | null>(null)
  
  // Modal state
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [selectedInvitation, setSelectedInvitation] = useState<InvitationDetails | null>(null)
  const [isLoadingDetails, setIsLoadingDetails] = useState(false)
  
  const itemsPerPage = 10
  const canManageInvitations = user && musicProjectId && isMusicProjectOwner(user, musicProjectId)

  // Fetch pending invitations
  const fetchInvitations = async () => {
    if (!musicProjectId) return
    
    setIsLoading(true)
    try {
      const response = await api.get<PendingInvitation[]>(
        `/musician/projects/${musicProjectId}/invitations/pending/`
      )
      
      if (response.status === 200 && response.data) {
        setInvitations(response.data)
      }
    } catch (error) {
      console.error('Error fetching invitations:', error)
      toast.error(t('members.invitations.errors.fetchError'))
    } finally {
      setIsLoading(false)
    }
  }

  // Fetch invitation details
  const fetchInvitationDetails = async (invitationId: number) => {
    if (!musicProjectId) return
    
    setIsLoadingDetails(true)
    try {
      const response = await api.get<InvitationDetails>(
        `/musician/projects/${musicProjectId}/invitations/${invitationId}/`
      )
      
      if (response.status === 200 && response.data) {
        setSelectedInvitation(response.data)
      }
    } catch (error) {
      console.error('Error fetching invitation details:', error)
      toast.error(t('members.invitations.errors.detailsError'))
    } finally {
      setIsLoadingDetails(false)
    }
  }

  // Delete invitation
  const handleDelete = async (invitationId: number, email: string) => {
    if (!musicProjectId) return
    
    if (!window.confirm(t('members.invitations.confirmDelete', { email }))) {
      return
    }
    
    setDeletingId(invitationId)
    try {
      const response = await api.delete(
        `/api/musician/projects/${musicProjectId}/invitations/${invitationId}/`
      )
      
      if (response.status === 200 || response.status === 204) {
        toast.success(t('members.invitations.deleteSuccess'))
        setInvitations(prev => prev.filter(inv => inv.id !== invitationId))
        onInvitationDeleted?.()
      }
    } catch (error) {
      console.error('Error deleting invitation:', error)
      toast.error(t('members.invitations.errors.deleteError'))
    } finally {
      setDeletingId(null)
    }
  }

  // Handle details button click
  const handleViewDetails = async (invitationId: number) => {
    setIsModalOpen(true)
    await fetchInvitationDetails(invitationId)
  }

  // Close modal
  const handleCloseModal = () => {
    setIsModalOpen(false)
    setSelectedInvitation(null)
  }

  // Get status badge
  const getStatusBadge = (status: string, expiresAt: string) => {
    const isExpired = new Date(expiresAt) < new Date()
    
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

  useEffect(() => {
    fetchInvitations()
  }, [musicProjectId])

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

  // Paginate data
  const totalPages = Math.ceil(invitations.length / itemsPerPage)
  const paginatedData = invitations.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  )

  const headers = [
    t('members.invitations.table.email'),
    t('members.invitations.table.status'),
    t('members.invitations.table.sentAt'),
    t('members.invitations.table.expiresAt'),
    t('members.invitations.table.actions')
  ]

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center w-full py-12">
        <span className="relative flex h-12 w-12 mb-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-12 w-12 bg-teal-300"></span>
        </span>
        <span className="text-gray-500 text-sm mt-2">
          {t('members.invitations.loading')}
        </span>
      </div>
    )
  }

  if (invitations.length === 0) {
    return (
      <div className="flex flex-col items-center py-8">
        <div className="text-gray-400 text-5xl mb-4">📧</div>
        <div className="font-medium text-slate-700 text-lg">
          {t('members.invitations.empty.title')}
        </div>
        <p className="text-gray-500">{t('members.invitations.empty.message')}</p>
      </div>
    )
  }

  return (
    <>
      <Table
        headers={headers}
        totalItems={invitations.length}
        itemsPerPage={itemsPerPage}
        currentPage={currentPage}
        onPageChange={(page) => {
          if (page >= 1 && page <= totalPages) {
            setCurrentPage(page)
          }
        }}
      >
        {paginatedData.map((invitation) => (
          <tr key={invitation.id} className="bg-white shadow-sm rounded-md">
            <td className="px-4 py-3 border-b border-gray-200">
              <span className="text-gray-900">{invitation.email}</span>
            </td>
            <td className="px-4 py-3 border-b border-gray-200">
              {getStatusBadge(invitation.status, invitation.expires_at)}
            </td>
            <td className="px-4 py-3 border-b border-gray-200">
              <span className="text-gray-600 text-sm">
                {moment(invitation.sent_at).fromNow()}
              </span>
            </td>
            <td className="px-4 py-3 border-b border-gray-200">
              <span className={`text-sm ${new Date(invitation.expires_at) < new Date() ? 'text-red-600 font-medium' : 'text-gray-600'}`}>
                {moment(invitation.expires_at).fromNow()}
              </span>
            </td>
            <td className="px-4 py-3 border-b border-gray-200">
              <div className="flex items-center gap-2">
                {/* Details button */}
                <button
                  className="text-blue-500 hover:bg-blue-50 rounded px-3 py-1 text-sm transition-colors"
                  onClick={() => handleViewDetails(invitation.id)}
                  type="button"
                  title={t('members.invitations.actions.details')}
                >
                  {t('members.invitations.actions.details')}
                </button>
                
                {/* Delete button - only show if user can manage invitations */}
                {canManageInvitations && (
                  <button
                    className="text-red-500 hover:bg-red-50 rounded p-1 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    onClick={() => handleDelete(invitation.id, invitation.email)}
                    disabled={deletingId === invitation.id}
                    type="button"
                    title={t('members.invitations.actions.delete')}
                  >
                    {deletingId === invitation.id ? (
                      <div className="w-5 h-5 border-2 border-red-500 border-t-transparent rounded-full animate-spin"></div>
                    ) : (
                      <svg viewBox="0 0 24 24" fill="none" width="20" height="20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="inline align-middle">
                        <path d="M3 6h18M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2m2 0v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6h14z"></path>
                      </svg>
                    )}
                  </button>
                )}
              </div>
            </td>
          </tr>
        ))}
      </Table>

      {/* Invitation Details Modal */}
      <InvitationDetailsModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        invitation={selectedInvitation}
        isLoading={isLoadingDetails}
      />
    </>
  )
}

export default PendingInvitationsTable
