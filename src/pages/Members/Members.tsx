import { CommonPageProps } from '@/types'
import { Buttons } from '@/components'
import SeparatorLine from '@/components/Separator/SeparatorLine'
import { useAuthStore } from '@/store/authStore'
import { useEffect, useState } from 'react'
import { useModal } from '@/components/hooks/useModal'
import { Modals, Inputs } from '@/components'
import { ProjectMember } from '@/types/musicProject.model'
import { useMembersStore } from './store/useMembersStore'
import { api } from '@/services/apiService'
import MembersTable from './Components/MembersTable'
import PendingInvitationsTable from './Components/PendingInvitationsTable'
import { isMusicProjectOwner } from '@/utils/profileUtils'
import toast from 'react-hot-toast'
import { useTranslation } from 'react-i18next'

const Members: React.FC<CommonPageProps> = () => {
  const { t } = useTranslation('common')
  // TODO: Add support for multiple accounts by storing the current music_project index somewhere...
  const { user, musicProjectId } = useAuthStore()
  const profileType = user?.music_project?.find(mp => mp.id === musicProjectId)?.project_type?.name

  const {
    count,
    setCount,
    currentPage,
    members,
    setMembers,
    lastFetched,
    setLastFetched,
  } = useMembersStore()
  const [isLoading, setIsLoading] = useState(false)
  const [isInviteLoading, setIsInviteLoading] = useState(false)
  const [owner, setOwner] = useState<ProjectMember | null>(null)
  const CACHE_DURATION = 5 * 60 * 1000 // 5 minutes

  // Modal state for inviting a new member
  const { isOpen: isInviteOpen, openModal: openInviteModal, closeModal: closeInviteModal } = useModal()
  const [newInvitation, setNewInvitation] = useState({
    emails: [] as string[],
    role: '',
    message: ''
  })
  const handleInvitationChange = (field: string, value: string | string[]) => {
    setNewInvitation((prev) => ({ ...prev, [field]: value }))
  }
  const handleInviteSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!musicProjectId) {
      toast.error(t('members.errors.noProject'))
      return
    }

    // Basic validation
    if (newInvitation.emails.length === 0) {
      toast.error(t('members.errors.noEmails'))
      return
    }

    setIsInviteLoading(true)
    
    try {
      // Create message template
      let message = newInvitation.message
      if (!message && newInvitation.role) {
        message = t('members.invitation.messageWithRole', { role: newInvitation.role })
      } else if (!message) {
        message = t('members.invitation.messageDefault')
      }

      // Create payload for bulk invitation endpoint
      const payload = {
        emails: newInvitation.emails.map(email => email.trim()),
        message: message
      }

      // Send bulk invitation request
      const response = await api.post(`/musician/projects/${musicProjectId}/invitations-many/`, payload)
      
      if (response && response.status >= 200 && response.status < 300) {
        const emailCount = newInvitation.emails.length
        toast.success(t('members.success.invitationsSent', { count: emailCount }))
        
        // Close modal and reset form
        closeInviteModal()
        setNewInvitation({ emails: [], role: '', message: '' })
        
        // Refresh the members list in case any of the invited users were already members
        fetchMembers(true)
      } else {
        throw new Error(t('members.errors.serverError'))
      }

    } catch (err: any) {
      console.error('Error inviting members:', err)
      
      // Handle specific error messages from the API
      if (err.response?.data?.message) {
        toast.error(t('members.errors.apiMessage', { message: err.response.data.message }))
      } else if (err.response?.data?.emails) {
        toast.error(t('members.errors.emailError', { error: err.response.data.emails[0] }))
      } else if (err.response?.status === 400) {
        toast.error(t('members.errors.invalidData'))
      } else if (err.response?.status === 404) {
        toast.error(t('members.errors.notFound'))
      } else if (err.response?.status === 403) {
        toast.error(t('members.errors.noPermission'))
      } else {
        toast.error(t('members.errors.general'))
      }
    } finally {
      setIsInviteLoading(false)
    }
  }

  // Helper to fetch and cache members
  const fetchMembers = async (force = false) => {
    
    if (!musicProjectId) return
    // Only fetch if force or cache is empty/stale
    const now = Date.now()
    if (!force && members.length > 0 && lastFetched && now - lastFetched < CACHE_DURATION) {
      return
    }
    setIsLoading(true)
    try {
      const response = await api.get<{ count: number, results: ProjectMember[] }>(`/musician/projects/${musicProjectId}/members?page=${currentPage}`)
      
      // Filter out the owner from members list
      const currentProject = user?.music_project?.find((p) => p.id === musicProjectId)
      const ownerId = currentProject?.owner
      
      const allMembers = response.data.results || response.data || []
      const ownerMember = allMembers.find((member: any) => member.user_id === ownerId || member.id === ownerId)
      const regularMembers = allMembers.filter((member: any) => member.user_id !== ownerId && member.id !== ownerId)
      
      setOwner(ownerMember || null)
      setMembers(regularMembers)
      setCount(regularMembers.length)
      
      setLastFetched(now)
    } catch (err) {
      console.error('Error fetching members:', err)
    } finally {
      setIsLoading(false)
    }
  }

  // Check if current project is a GROUP type
  const isGroupProject = profileType === 'GROUP'

  useEffect(() => {
    if (isGroupProject) {
      fetchMembers()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentPage, isGroupProject])

  // If not a group project, show message
  if (!isGroupProject) {
    return (
      <div className="p-10">
        <div className="mb-6 flex flex-col gap-2">
          <h1 className="md:text-4xl text-2xl font-bold text-slate-800">{t('members.title')}</h1>
          <p className="text-gray-600">{t('members.notGroup.message')}</p>
        </div>
        
        <SeparatorLine />
        
        <div className="text-center py-12">
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-8 max-w-md mx-auto">
            <span className="text-4xl mb-4 block">👤</span>
            <h3 className="text-lg font-semibold text-yellow-800 mb-2">
              {t('members.notGroup.individual')}
            </h3>
            <p className="text-yellow-700 text-sm">
              {t('members.notGroup.individualMessage')}
            </p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="p-10">
      <div className="bg-gray-100 md:flex justify-between gap-5 p-3 rounded-xl w-full mb-6">
        <p>{t('members.description')}</p>
        <Buttons.ToggleButton defaultChecked={true} />
      </div>

      <div className="mb-6 flex flex-col gap-2">
        <h1 className="md:text-4xl text-2xl font-bold text-slate-800">{t('members.title')}</h1>
        <p className="text-gray-600">{
          isMusicProjectOwner(user!, musicProjectId!) ?
          t('members.descriptionOwner')
          :
          t('members.descriptionMember')
}
        </p>
      </div>

      <SeparatorLine />

      {/* Owner Section */}
      {owner && (
        <div className="mb-6">
          <div className="flex flex-col gap-1 mb-4">
            <h2 className="md:font-xl font-lg font-medium">{t('members.owner.title')}</h2>
            <p className="text-gray-600">{t('members.owner.description')}</p>
          </div>
          
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center">
                <span className="text-white font-semibold">
                  {owner.name ? owner.name[0].toUpperCase() : user?.name?.[0].toUpperCase() || 'A'}
                </span>
              </div>
              <div>
                <h4 className="font-medium text-blue-900">
                  {owner.name || user?.name || t('members.owner.defaultName')}
                </h4>
                <p className="text-sm text-blue-700">
                  {owner.email || user?.email || t('members.owner.noEmail')}
                </p>
                <span className="bg-blue-100 text-blue-800 text-xs font-medium px-2.5 py-0.5 rounded mt-1 inline-block">
                  {t('members.owner.badge')}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Pending Invitations Section */}
      {isMusicProjectOwner(user!, musicProjectId!) && (
        <div className="mb-8">
          <div className="flex flex-col gap-1 mb-4">
            <h2 className="md:font-xl font-lg font-medium">{t('members.invitations.title')}</h2>
            <p className="text-gray-600">{t('members.invitations.description')}</p>
          </div>
          <PendingInvitationsTable onInvitationDeleted={() => fetchMembers(true)} />
        </div>
      )}

      <div className="flex justify-between items-center">
        <div className="flex flex-col gap-1">
          <h2 className="md:font-xl font-lg font-medium">{t('members.registered.title')}</h2>
          <p className="text-gray-600">
            {
              isMusicProjectOwner(user!, musicProjectId!) ?
              t('members.registered.descriptionOwner')
              :
              t('members.registered.descriptionMember')
            }
          </p>
        </div>
        <div className="flex gap-2">
          {isMusicProjectOwner(user!, user?.music_project?.find((project) => project.id === musicProjectId)?.id!) && (
            <button
              className="bg-teal-300 rounded-full p-2 px-4 font-medium disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
              onClick={openInviteModal}
              disabled={isInviteLoading}
            >
              {isInviteLoading ? (
                <>
                  <div className="w-4 h-4 border-2 border-gray-700 border-t-transparent rounded-full animate-spin"></div>
                  {t('members.buttons.sending')}
                </>
              ) : (
                t('members.buttons.invite')
              )}
            </button>
          )}
          <button
            className="bg-gray-200 rounded-full p-2 px-4 font-medium text-gray-700 hover:bg-gray-300 transition"
            onClick={() => fetchMembers(true)}
            disabled={isLoading}
            title={t('members.buttons.refreshTitle')}
          >
            {t('members.buttons.refresh')}
          </button>
        </div>
      </div>

      {/* Loading animation for the table */}
      <div className="min-h-[200px] flex items-center justify-center w-full">
        {isLoading ? (
          <div className="flex flex-col items-center justify-center w-full py-12">
            <span className="relative flex h-12 w-12 mb-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-12 w-12 bg-teal-300"></span>
            </span>
            <span className="text-gray-500 text-sm mt-2">{t('members.loading')}</span>
          </div>
        ) : (
          members.length > 0 ? (
            <MembersTable 
              data={members} 
              headers={[
                t('members.table.headers.name'),
                t('members.table.headers.email'),
                t('members.table.headers.role'),
                t('members.table.headers.actions')
              ]} 
              totalCount={count}
              onRefresh={() => fetchMembers(true)}
            />
          ) : (
            <div className="flex flex-col items-center">
              <div className="font-medium text-slate-700 text-lg">{t('members.empty.title')}</div>
              <p className="text-gray-500">{t('members.empty.message')}</p>
            </div>
          )
        )}
      </div>

      {/* Modal for inviting a new member */}
      <Modals.InfoModal
        title={t('members.modal.title')}
        isOpen={isInviteOpen}
        onClose={closeInviteModal}
      >
        <p className="text-gray-600 mb-4">
          {t('members.modal.description')}
        </p>
        <form onSubmit={handleInviteSubmit} className="space-y-4 py-2">
          <Inputs.MultiEmail
            label={t('members.modal.emailLabel')}
            value={newInvitation.emails}
            onChange={(emails) => handleInvitationChange('emails', emails)}
            placeholder={t('members.modal.emailPlaceholder')}
            maxHeight="150px"
          />
          <Inputs.Text
            label={t('members.modal.roleLabel')}
            name="role"
            value={newInvitation.role}
            onChange={e => handleInvitationChange('role', (e as React.ChangeEvent<HTMLInputElement>).currentTarget.value)}
            placeholder={t('members.modal.rolePlaceholder')}
          />
          <Inputs.TextArea
            label={t('members.modal.messageLabel')}
            name="message"
            value={newInvitation.message}
            onValueChange={(value) => handleInvitationChange('message', value)}
            placeholder={t('members.modal.messagePlaceholder')}
            rows={3}
          />
          <div className="flex justify-end gap-2 pt-2">
            <button 
              type="button" 
              className="bg-gray-200 rounded px-4 py-2 disabled:opacity-50" 
              onClick={closeInviteModal}
              disabled={isInviteLoading}
            >
              {t('members.modal.cancel')}
            </button>
            <button 
              type="submit" 
              className="bg-teal-500 text-white rounded px-4 py-2 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
              disabled={isInviteLoading || newInvitation.emails.length === 0}
            >
              {isInviteLoading ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  {t('members.modal.sendingCount')} {newInvitation.emails.length} {newInvitation.emails.length === 1 ? t('members.modal.invitation') : t('members.modal.invitations').toLowerCase()}...
                </>
              ) : (
                `${t('members.modal.send')} ${newInvitation.emails.length || ''} ${newInvitation.emails.length === 1 ? t('members.modal.invitation') : t('members.modal.invitations')}`
              )}
            </button>
          </div>
        </form>
      </Modals.InfoModal>
    </div>
  )
}

export default Members
