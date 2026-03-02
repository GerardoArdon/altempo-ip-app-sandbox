import { useModal } from '@/components/hooks/useModal'
import { Toaster } from 'sonner'
import { useAuthStore } from '@/store/authStore'
import Invitation from './Invitation'
import InfoModal from '../../../components/Modals/InfoModal/InfoModal'

const InvitationSelector = () => {
    const { isOpen, openModal, closeModal } = useModal()
    const { pendingInvitations } = useAuthStore()

    

    return (
        <>
            <Toaster 
                position="top-right"
                richColors
                closeButton
                expand={true}
            />
            <button onClick={openModal} className="border border-gray-500 rounded-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2">
                Ver invitaciones pendientes
            </button>
            <InfoModal isOpen={isOpen} onClose={closeModal} title="Invitaciones">
                <div className="flex flex-col gap-4">
                    {pendingInvitations && pendingInvitations.length > 0 ? (
                        pendingInvitations.map((invitation) => (
                            <Invitation key={invitation.id} invitation={invitation} />
                        ))
                    ) : (
                        <p className="text-center text-gray-500">
                            No tienes invitaciones pendientes.
                        </p>
                    )}
                </div>
            </InfoModal>
        </>
    )
}

export default InvitationSelector