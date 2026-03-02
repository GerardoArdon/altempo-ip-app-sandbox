import cn from 'classnames'
import { ButtonProps } from '@/types'
import styles from '../styles'

const IconButton: React.FC<ButtonProps> = ({
  children,
  className,
  ...rest
}) => (
  <button className={cn(styles, 'icon-button', className)} {...rest}>
    {children}
  </button>
)

export default IconButton
