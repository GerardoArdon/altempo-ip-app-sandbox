import cn from 'classnames'
import { ButtonProps } from '@/types'
import styles from '../styles'

const OutlineButton: React.FC<ButtonProps> = ({
  children,
  className,
  ...rest
}) => (
  <button className={cn('outline-button', styles, className)} {...rest}>
    {children}
  </button>
)

export default OutlineButton
