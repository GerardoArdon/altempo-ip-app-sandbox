// c:\Users\ferna\Documents\code\altempo\altempo-app\src\pages\MusicianProfileType\components\Invitation.tsx
import React, { useState } from 'react'
import { toast } from 'sonner'
import { MusicProjectInvitation } from '@/types/musicProject.model'
import { useAuthStore } from '@/store/authStore'

interface InvitationProps {
    invitation: MusicProjectInvitation
}

const Invitation: React.FC<InvitationProps> = ({ invitation }) => {
    const { band_name, status, id } = invitation
    const { acceptInvitation, declineInvitation } = useAuthStore()
    const [isLoading, setIsLoading] = useState(false)

    const handleAccept = async () => {
        setIsLoading(true)
        try {
            const success = await acceptInvitation(id)
            if (success) {
                toast.success(`¡Invitación de ${band_name} aceptada!`, {
                    description: 'Ahora eres miembro del grupo musical.',
                    duration: 4000,
                })
                
            } else {
                toast.error('Error al aceptar la invitación', {
                    description: 'Por favor intenta de nuevo.',
                    duration: 4000,
                })
            }
        } finally {
            setIsLoading(false)
        }
    }

    const handleDecline = async () => {
        if (window.confirm(`¿Estás seguro de que quieres rechazar la invitación de ${band_name}?`)) {
            setIsLoading(true)
            try {
                const success = await declineInvitation(id)
                if (success) {
                    toast.info(`Invitación de ${band_name} rechazada`, {
                        description: 'La invitación ha sido rechazada.',
                        duration: 4000,
                    })
                    
                } else {
                    toast.error('Error al rechazar la invitación', {
                        description: 'Por favor intenta de nuevo.',
                        duration: 4000,
                    })
                }
            } finally {
                setIsLoading(false)
            }
        }
    }

    // A simple function to get initials from a name
    const getInitials = (name: string) => {
        return name
            .split(' ')
            .map((n) => n[0])
            .join('')
            .toUpperCase()
    }

    return (
        <div className="flex items-start p-4 border-b border-gray-200 last:border-b-0">
            <div className="flex-shrink-0 mr-4">
                <div className="flex items-center justify-center w-12 h-12 bg-purple-100 rounded-full text-purple-600 font-bold text-sm">
                    {getInitials(band_name)}
                </div>
            </div>
            <div className="flex-grow min-w-0">
                <h3 className="font-semibold text-sm text-gray-900 mb-1">Miembro de banda</h3>
                <p className="text-sm text-gray-600 mb-3">
                    Has sido invitado a unirte a{' '}
                    <span className="font-semibold text-gray-900">{band_name}</span>
                </p>
                <div className="flex flex-wrap gap-2">
                    <button
                        onClick={handleDecline}
                        disabled={isLoading}
                        className="px-3 py-1.5 text-xs font-medium border border-gray-300 text-gray-700 bg-white rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-1 focus:ring-gray-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                    >
                        {isLoading ? 'Procesando...' : 'Rechazar'}
                    </button>
                    <button
                        onClick={handleAccept}
                        disabled={isLoading}
                        className="px-3 py-1.5 text-xs font-medium bg-purple-600 text-white rounded-md hover:bg-purple-700 focus:outline-none focus:ring-2 focus:ring-offset-1 focus:ring-purple-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                    >
                        {isLoading ? 'Procesando...' : 'Aceptar'}
                    </button>
                </div>
            </div>
            {status === 'PENDING' && (
                <div className="flex-shrink-0 ml-3">
                    <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                </div>
            )}
        </div>
    )
}

export default Invitation