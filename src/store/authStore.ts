import { create } from 'zustand'
import { persist, createJSONStorage, StateStorage } from 'zustand/middleware'
import { AuthenticationState, UserProfile } from '@/types'
import { MusicProjectInvitation } from '@/types/musicProject.model'
import { api } from '@/services/apiService'

//const userProfile: UserProfile = null as any
interface AuthState {
  accessToken: string | null
  rememberMe: boolean
  user: UserProfile | null
  error: string | null
  lastAttemptedRoute: string | null
  musicProjectId: number | null
  completedSteps: {
    isProfileInfoCompleted: boolean
    isVerificationStepCompleted: boolean
    isAvailabilityCompleted: boolean
  }
  pendingInvitations: MusicProjectInvitation[]
  selectedServices: number[] // Store selected service IDs temporarily during onboarding
  setCompletedSteps: (steps: Partial<AuthState['completedSteps']>) => void
  setCredentials: (token: string, remember: boolean) => void
  setPendingInvitations: (invitations: MusicProjectInvitation[]) => void
  setUser: (user: UserProfile | null, newPermissions?: string[]) => void
  setLastAttemptedRoute: (route: string | null) => void
  clearError: () => void
  logout: () => void
  setMusicProjectId: (id: number | null) => void
  setSelectedServices: (services: number[]) => void
  clearSelectedServices: () => void
  acceptInvitation: (invitationId: number) => Promise<boolean>
  declineInvitation: (invitationId: number) => Promise<boolean>
}

const createCustomStorage = (): StateStorage => ({
  getItem: (name) => {
    const localValue = localStorage.getItem(name)
    const sessionValue = sessionStorage.getItem(name)
    return localValue || sessionValue || null
  },
  setItem: (name, value) => {
    try {
      const parsedValue = JSON.parse(value)
      const rememberMe = parsedValue.state?.rememberMe

      localStorage.removeItem(name)
      sessionStorage.removeItem(name)

      if (rememberMe) {
        localStorage.setItem(name, value)
      } else {
        sessionStorage.setItem(name, value)
      }
    } catch (error) {
      console.error('Error saving auth state:', error)
    }
  },
  removeItem: (name) => {
    localStorage.removeItem(name)
    sessionStorage.removeItem(name)
  }
})

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      accessToken: null,
      rememberMe: false,
      pendingInvitations: [],
      user: null,
      error: null,
      lastAttemptedRoute: null,
      musicProjectId: null,
      selectedServices: [],
      completedSteps: {
        isProfileInfoCompleted: false,
        isVerificationStepCompleted: false,
        isAvailabilityCompleted: false
      },
      setCompletedSteps: (steps) => {
        set((state) => ({
          completedSteps: { ...state.completedSteps, ...steps }
        }))
      },
      setCredentials: (token, remember) =>
        set({
          accessToken: token,
          rememberMe: remember
        }),
      setPendingInvitations: (invitations) => set({ pendingInvitations: invitations }),
      setUser: (user, newPermissions?: string[]) => {
        const firstMusicProjectId = user?.music_project?.find((mp) => mp.project_type?.name === "INDIVIDUAL")?.id || null
        if (newPermissions) {
          set({ user: { ...user as UserProfile, permissions: newPermissions }, musicProjectId: firstMusicProjectId })
        } else {
          set({ user, musicProjectId: firstMusicProjectId })
        }
      },
      setLastAttemptedRoute: (route) => set({ lastAttemptedRoute: route }),
      setMusicProjectId: (id) => set({ musicProjectId: id }),
      clearError: () => set({ error: null }),
      setSelectedServices: (services: number[]) => set({ selectedServices: services }),
      clearSelectedServices: () => set({ selectedServices: [] }),
      acceptInvitation: async (invitationId: number) => {
        try {
          const response = await api.patch(`/api/invitations/${invitationId}/accept/`, {
            action: "accept"
          })
          
          if (response.status === 200) {
            // Remove the accepted invitation from pending invitations
            set((state) => ({
              pendingInvitations: state.pendingInvitations.filter(
                (invitation) => invitation.id !== invitationId
              )
            }))
            return true
          } else {
            console.error('Failed to accept invitation:', response.message)
            return false
          }
        } catch (error) {
          console.error('Error accepting invitation:', error)
          return false
        }
      },
      declineInvitation: async (invitationId: number) => {
        try {
          const response = await api.patch(`/api/invitations/${invitationId}/decline/`, {
            action: "decline"
          })
          
          if (response.status === 200) {
            // Remove the declined invitation from pending invitations
            set((state) => ({
              pendingInvitations: state.pendingInvitations.filter(
                (invitation) => invitation.id !== invitationId
              )
            }))
            return true
          } else {
            console.error('Failed to decline invitation:', response.message)
            return false
          }
        } catch (error) {
          console.error('Error declining invitation:', error)
          return false
        }
      },
      logout: () => {
        // Clear onboarding storage to prevent data persistence across accounts
        localStorage.removeItem('onboarding-storage')
        sessionStorage.removeItem('onboarding-storage')
        
        set({
          accessToken: null,
          rememberMe: false,
          user: null,
          error: null,
          lastAttemptedRoute: null,
          musicProjectId: null,
          selectedServices: []
        })
      }
    }),
    {
      name: 'auth-storage',
      storage: createJSONStorage(() => createCustomStorage()),
      partialize: (state) => ({
        accessToken: state.accessToken,
        rememberMe: state.rememberMe,
        user: state.user,
        error: state.error,
        lastAttemptedRoute: state.lastAttemptedRoute,
        musicProjectId: state.musicProjectId,
        selectedServices: state.selectedServices
      }),
      onRehydrateStorage: () => (state) => {
        if (!state) return
        const hasToken = (state.rememberMe ? localStorage : sessionStorage).getItem('auth-storage')
        if (!hasToken) {
          state.accessToken = null
        }
      }
    }
  )
)

export const useAuthState = create<AuthenticationState>((set) => ({
  user: null,
  error: null,
  lastAttemptedRoute: null,
  musicProjectId: null,
  setUser: (user) => set({ user }),
  setLastAttemptedRoute: (route) => set({ lastAttemptedRoute: route }),
  setMusicProjectId: (id: number | null) => set({ musicProjectId: id }),
  clearError: () => set({ error: null })
}))
