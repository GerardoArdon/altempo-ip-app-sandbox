import { useAuth } from '@/hooks'

export const useDynamicUrlHome = () => {
  const { user } = useAuth()

  const rolesRoutes = {
    TALENT_HUNTER: '/talent-hunter',
    MUSICIAN: '/music',
    STUDENT: '/student'
  }

  return user?.accountType ? rolesRoutes[user.accountType] : '/'
}
