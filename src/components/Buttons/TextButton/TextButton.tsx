import cn from 'classnames'
import { ButtonProps } from '@/types'

import styles from '../styles'

const TextButton: React.FC<ButtonProps> = ({
  children,
  className,
  ...rest
}) => (
  <button className={cn('text-button', styles, className)} {...rest}>
    {children}
  </button>
)

export default TextButton
