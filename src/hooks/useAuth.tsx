import { useEffect, useCallback, useState, useRef } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { useAuthStore } from '@/store/authStore'
import AuthApi from '@/services/authServices'
import { isSuccessStatusCode } from '@/utils/apiUtils'
import { getPermissionsByAccountType, isGroupMusicProject } from '@/utils/profileUtils'
import { routeConfigs } from '@/store/routesConfig'
import { UserProfile } from '@/types'

const useAuth = () => {
  const navigate = useNavigate()
  const location = useLocation()

  const {
    accessToken,
    user,
    error,
    lastAttemptedRoute,
    musicProjectId,
    setUser,
    setLastAttemptedRoute,
    clearError,
    logout
  } = useAuthStore()

  const [isLoading, setIsLoading] = useState<boolean>(true)
  const isFetchingUserInfo = useRef<boolean>(false)

  const fetchUserInfo = useCallback(async () => {
    if (isFetchingUserInfo.current) return
    isFetchingUserInfo.current = true
    setIsLoading(true)
    try {
      const response = await AuthApi.getUserProfile()

      if (response && isSuccessStatusCode(response.status)) {
        const userData = response.data as UserProfile
        const currentProjectId = musicProjectId || userData?.music_project?.[0]?.id || 0
        const profilePermissions =
          userData?.permissions ||
          getPermissionsByAccountType(
            userData?.accountType,
            false,
            isGroupMusicProject(userData, currentProjectId)
          )
        setUser({ ...userData, permissions: profilePermissions })

        if (lastAttemptedRoute) {
          navigate(lastAttemptedRoute)
          setLastAttemptedRoute(null)
        }
      } else {
        throw new Error(
          response?.message || 'Error al obtener información del usuario'
        )
      }
    } catch (error: any) {
      if (error.status === 401) {
        setLastAttemptedRoute(location.pathname)
        useAuthStore.getState().logout()
        navigate('/signin')
      } else {
        useAuthStore.setState({
          error: error.message || 'Error desconocido'
        })
      }
    } finally {
      if (isLoading) setIsLoading(false)
      isFetchingUserInfo.current = false
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lastAttemptedRoute, location.pathname, navigate, setUser, setLastAttemptedRoute])

  useEffect(() => {
    const init = async () => {
      const currentRoute = routeConfigs.find(
        (route) => route.path === location.pathname
      )
      const isCurrentRoutePublic = currentRoute?.isPublic ?? false

      if (!accessToken) {
        if (!isCurrentRoutePublic) {
          setUser(null)
          setIsLoading(false)
          navigate('/signin')
          return
        }
        setIsLoading(false)
        return
      }

      if (!user) {
        await fetchUserInfo()
        return
      }

      setIsLoading(false)
    }

    init()
  }, [accessToken, user, location.pathname, fetchUserInfo, setUser, navigate])

  const isAuthorized = (): boolean => {
    return !!accessToken && !!user && !isLoading
  }

  // Function to refresh user profile data from the API
  const refreshProfile = useCallback(async (): Promise<UserProfile | null> => {
    try {
      const response = await AuthApi.getUserProfile()

      if (response && isSuccessStatusCode(response.status)) {
        const userData = response.data as UserProfile
        const currentProjectId = musicProjectId || userData?.music_project?.[0]?.id || 0
        const profilePermissions =
          userData?.permissions ||
          getPermissionsByAccountType(
            userData?.accountType,
            false,
            isGroupMusicProject(userData, currentProjectId)
          )
        const updatedUser = { ...userData, permissions: profilePermissions }
        setUser(updatedUser)
        return updatedUser
      }
      return null
    } catch (error) {
      console.error('Error refreshing profile:', error)
      return null
    }
  }, [musicProjectId, setUser])

  return { user, isLoading, error, isAuthorized, logout, clearError, refreshProfile }
}

export default useAuth
