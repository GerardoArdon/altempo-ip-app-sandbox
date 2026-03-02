import { useAuthStore } from '@/store/authStore'
import { SigninFields, User } from '@/types'
import { SignupData } from '@/types/signup.model'
import { 
  MusicianRegistrationPayload, 
  TalentHunterRegistrationPayload, 
  RegistrationResponse, 
  StudentRegistrationPayload,
  WishlistRegistrationResponse
} from '@/types/registration.model'
import { api } from './apiService'
import { isSuccessStatusCode } from '@/utils/apiUtils'

class AuthApi {
  static async signin(data: SigninFields) {
    try {
      const response = await api.post<{ access: string }>('/auth/login/', {
        username: data.username,
        password: data.password
      })
      if (isSuccessStatusCode(response.status)) {
        useAuthStore
          .getState()
          .setCredentials(response.data.access, data.rememberMe)
      }

      return response
    } catch (error) {
      console.error('API', error)
    }
  }

  static handleLogout = () => {
    useAuthStore.getState().logout()
  }

  static async requestPasswordReset(email: string) {
    try {
      return await api.post<{ message: string }>(
        '/auth/password/reset/',
        {
          email
        }
      )
    } catch (error) {
      console.error('API', error)
    }
  }

  static async resetPassword(data: {
    uid: string
    token: string
    password: string
    passwordConfirmation: string
  }) {
    try {
      return await api.post<{ message: string }>('/auth/password/reset/confirm/', data)
    } catch (error) {
      console.error('API', error)
    }
  }

  static async getUserProfile() {
    try {
      return await api.get<User>('/auth/profile')
    } catch (error) {
      console.error('API', error)
    }
  }

  static async updateProfile(data: { timezone?: string; email?: string }) {
    try {
      return await api.patch<User>('/api/auth/profile/', data)
    } catch (error) {
      console.error('API', error)
      throw error
    }
  }

  static async signup(data: SignupData) {
    try {
      return await api.post<{ message: string }>('/auth/signup', data)
    } catch (error) {
      console.error('API', error)
    }
  }

  static async verifyEmail(token: string) {
    try {
      const response = await api.post<{ message: string }>(
        '/auth/verify-email',
        {
          token
        }
      )

      if (response.status === 200) {
        useAuthStore.getState().setCredentials(token, false)
      }

      return response
    } catch (error) {
      console.error('API', error)
    }
  }

  static async checkVerified(profileId: number | string) {
    try {
      return await api.get<{ verified: boolean }>(
        `/auth/profile/${profileId}/checkVerified`
      )
    } catch (error) {
      console.error('API', error)
      throw error
    }
  }

  static async sendEmailVerify() {
    try {
      return await api.post<{
        send: boolean
        verify: boolean
      }>(
        `/auth/verify/send/`
      )
    } catch (error) {
      console.error('API', error)
      throw error
    }
  }

  /**
   * Register a new musician account
   */
  static async registerMusician(data: MusicianRegistrationPayload) {
    try {
      const response = await api.post<RegistrationResponse>(
        '/auth/register/musician/',
        data
      )
      
      if (isSuccessStatusCode(response.status)) {
        useAuthStore.getState().setCredentials(response.data.access, true)
        
        // Musicians may have pending invitations
        if (response.data.pending_invitations) {
          useAuthStore.getState().setPendingInvitations(response.data.pending_invitations)
        }
      }
      
      return response
    } catch (error) {
      console.error('Musician registration error:', error)
      throw error
    }
  }

  /**
   * Register a new talent hunter account
   */
  static async registerTalentHunter(data: TalentHunterRegistrationPayload) {
    try {
      const response = await api.post<RegistrationResponse>(
        '/auth/register/talent-hunter/',
        data
      )
      
      if (isSuccessStatusCode(response.status)) {
        useAuthStore.getState().setCredentials(response.data.access, true)
      }
      
      return response
    } catch (error) {
      console.error('Talent hunter registration error:', error)
      throw error
    }
  }


  static async registerStudent(data: StudentRegistrationPayload) {
    try {
      const response = await api.post<WishlistRegistrationResponse>(
        '/auth/register/student/',
        data
      )

      if (isSuccessStatusCode(response.status)) {
        useAuthStore.getState().setCredentials(response.data.user.access, true)
      }

      return response
    } catch (error) {
      console.error('Student registration error:', error)
      throw error
    }
  }
}

export default AuthApi
