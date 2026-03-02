import cn from 'classnames'
import { CommonPageProps } from '@/types'

import styles from './styles'

const ServerError: React.FC<CommonPageProps> = () => {
  return (
    <div className={cn(styles)}>
      <h1 className="display-md">Server error</h1>
    </div>
  )
}

export default ServerError
