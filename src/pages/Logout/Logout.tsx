import { useEffect } from 'react'
import { useAuth } from '@/hooks'

const Logout: React.FC = () => {
  const { logout } = useAuth()

  useEffect(() => {
    logout()
  }, [logout])

  return <h1>&nbsp;</h1>
}

export default Logout
