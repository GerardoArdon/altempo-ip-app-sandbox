import cn from 'classnames'
import { CommonPageProps } from '@/types'

import styles from './styles'

const Membership: React.FC<CommonPageProps> = ({ title }) => {
  return (
    <div className={cn(styles)}>
      <h1 className="display-md">{title}</h1>
    </div>
  )
}

export default Membership
