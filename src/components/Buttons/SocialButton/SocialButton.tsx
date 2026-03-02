import cn from 'classnames'
import { ButtonProps } from '@/types'
import FacebookIcon from '@assets/icons/facebook.svg?react'
import GoogleIcon from '@assets/icons/google.svg?react'
import AppleIcon from '@assets/icons/apple.svg?react'
import styles from '../styles'

interface SocialButtonProps extends ButtonProps {
  social: 'facebook' | 'google' | 'apple'
}

const SOCIAL_ICONS = {
  facebook: FacebookIcon,
  google: GoogleIcon,
  apple: AppleIcon
}

const SocialButton: React.FC<SocialButtonProps> = ({
  className,
  social,
  ...rest
}) => {
  const Icon = SOCIAL_ICONS[social]

  return (
    <button
      className={cn(styles, 'social-button', className, social)}
      {...rest}
    >
      <Icon className="icon" />
    </button>
  )
}

export default SocialButton
