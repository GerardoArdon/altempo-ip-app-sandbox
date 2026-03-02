import cn from 'classnames'
import { useNavigate } from 'react-router-dom'
import { CommonPageProps } from '@/types'
import { Buttons } from '@/components'

import styles from './styles'

const NotFound: React.FC<CommonPageProps> = ({ title }) => {
  const navigate = useNavigate()

  return (
    <div className={cn(styles)}>
      <div>
        <h1>404</h1>
        <p>{title}</p>
        <p className="subtitle">
          La página que estás buscando no existe o fue removida.
        </p>
        <Buttons.DefaultButton
          type="button"
          onClick={() => navigate('/signin', { replace: true })}
        >
          <span>Ir al home</span>
        </Buttons.DefaultButton>
      </div>
    </div>
  )
}

export default NotFound
