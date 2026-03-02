import { useNavigate } from 'react-router-dom'
import cn from 'classnames'
import { Buttons, Spinner } from '@/components'
import useVerifyEmail from './hooks/useVerifyEmail'
import styles from './styles'

import AltempoIcon from '@assets/icons/altempo.svg?react'
import { useAuthStore } from '@/store/authStore'
import { useEffect } from 'react'

const VerifyEmail = () => {
  const navigate = useNavigate()
  const { status, message, isLoading } = useVerifyEmail()

  

  // redirect if the user is already verified
  useEffect(() => {
    if (!useAuthStore.getState().user) {
      navigate('/signin')
    }

    if (useAuthStore.getState().user!.verified) {
      navigate('/musician-profile-type')
    }
  }, [navigate])

  return (
    <div className={styles}>
      <div className="icon-container">
        <AltempoIcon className="altempo-icon" />
      </div>
      <div className="content">
        <div className="message-container">
          <h2 className={cn('heading-4')}>{message.title}</h2>
          <span className={cn('paragraph-base', 'message-description', status)}>
            {message.description}
          </span>
        </div>
        <div className="spinner-container">{isLoading && <Spinner />}</div>
        {status === 'error' && (
          <Buttons.DefaultButton
            onClick={() => navigate('/signin')}
            type="button"
            className="go-to-signin-button"
          >
            Iniciar sesión
          </Buttons.DefaultButton>
        )}
      </div>
    </div>
  )
}

export default VerifyEmail
