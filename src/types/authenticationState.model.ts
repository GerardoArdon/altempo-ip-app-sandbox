import { AuthenticatedUser } from './authenticatedUser.model'
import { UserProfile } from './userProfile.model'

export type User = UserProfile & AuthenticatedUser
export interface AuthenticationState {
  user: User | null
  error: string | null
  lastAttemptedRoute: string | null
  musicProjectId: number | null
  setUser: (user: User | null) => void
  setLastAttemptedRoute: (route: string | null) => void
  clearError: () => void
  setMusicProjectId: (id: number | null) => void
}
