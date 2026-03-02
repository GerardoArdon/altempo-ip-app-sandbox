import { useNavigate } from 'react-router-dom'
import cn from 'classnames'
import { Buttons } from '@/components'
import AuthApi from '@/services/authServices'
import styles from './styles'

const NotAuthorized: React.FC = () => {
  const navigate = useNavigate()

  const handleLogout = () => {
    AuthApi.handleLogout()
    navigate('/signin', { replace: true })
  }

  return (
    <div className={cn(styles)}>
      <div className="px-4">
        <h1>No tienes autorización</h1>
        <p className="subtitle">
          No tienes permisos para acceder a esta página.
        </p>
        <div className="flex gap-4 py-8">
          <Buttons.DefaultButton
            type="button"
            onClick={() => navigate('/', { replace: true })}
            className="!bg-main-500 hover:!bg-main-600 !text-white"
          >
            <span>Ir al home</span>
          </Buttons.DefaultButton>
          <Buttons.DefaultButton
            type="button"
            onClick={handleLogout}
            className="!bg-red-500 hover:!bg-red-600 !text-white"
          >
            <span>Cerrar sesión</span>
          </Buttons.DefaultButton>
        </div>
      </div>
    </div>
  )
}

export default NotAuthorized
