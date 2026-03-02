import { useState, useCallback } from 'react'
import { api } from '@/services/apiService'
import { MusicProjectInvitation } from '@/types/musicProject.model'

interface UseInvitationsReturn {
  isProcessing: boolean
  error: string | null
  acceptInvitation: (invitationId: number) => Promise<boolean>
  declineInvitation: (invitationId: number) => Promise<boolean>
  getInvitationDetails: (invitationId: number) => Promise<MusicProjectInvitation | null>
  clearError: () => void
}

const useInvitations = (): UseInvitationsReturn => {
  const [isProcessing, setIsProcessing] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const acceptInvitation = useCallback(async (invitationId: number): Promise<boolean> => {
    try {
      setIsProcessing(true)
      setError(null)

      
      
      const response = await api.patch(`/api/invitations/${invitationId}/accept/`, {
        action: 'accept'
      });
      
      
      
      if (response.status === 200 || response.status === 204) {
        return true
      } else {
        throw new Error(response.message || 'Error al aceptar la invitación')
      }
    } catch (err: any) {
      console.error('Error accepting invitation:', err)
      setError(err.response?.data?.message || err.message || 'Error al aceptar la invitación')
      return false
    } finally {
      setIsProcessing(false)
    }
  }, [])

  const declineInvitation = useCallback(async (invitationId: number): Promise<boolean> => {
    try {
      setIsProcessing(true)
      setError(null)

      

      const response = await api.patch(`/api/invitations/${invitationId}/accept/`, {
        action: 'decline'
      })
      
      
      
      if (response.status === 200 || response.status === 204) {
        return true
      } else {
        throw new Error(response.message || 'Error al rechazar la invitación')
      }
    } catch (err: any) {
      console.error('Error declining invitation:', err)
      setError(err.response?.data?.message || err.message || 'Error al rechazar la invitación')
      return false
    } finally {
      setIsProcessing(false)
    }
  }, [])

  const getInvitationDetails = useCallback(async (invitationId: number): Promise<MusicProjectInvitation | null> => {
    try {
      
      
      const response = await api.get<MusicProjectInvitation>(`/api/musician/invitations/${invitationId}/`)
      
      
      
      if (response.status === 200 && response.data) {
        return response.data
      } else {
        throw new Error(response.message || 'Error al obtener detalles de la invitación')
      }
    } catch (err: any) {
      console.error('Error fetching invitation details:', err)
      setError(err.response?.data?.message || err.message || 'Error al obtener detalles de la invitación')
      return null
    }
  }, [])

  const clearError = useCallback(() => {
    setError(null)
  }, [])

  return {
    isProcessing,
    error,
    acceptInvitation,
    declineInvitation,
    getInvitationDetails,
    clearError
  }
}

export default useInvitations
