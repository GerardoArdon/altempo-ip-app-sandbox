import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import cn from 'classnames'
import { InputProps } from '@/types'
import styles from '../styles'

import EyeIcon from '@assets/icons/eye.svg?react'
import EyeOffIcon from '@assets/icons/eye-off.svg?react'

const Text: React.FC<InputProps> = ({
  label,
  helperText,
  optional = false,
  error,
  className,
  type,
  disabled,
  showRevealPasswordButton = true,
  ...rest
}) => {
  const { t } = useTranslation('common')
  const [showPassword, setShowPassword] = useState<boolean>(false)

  return (
    <div className={cn(styles, 'text', className, { disabled })}>
      <div className="input-wrapper">
        <input
          {...rest}
          placeholder=""
          className={cn('input-field', {
            'has-error': error,
            'is-optional': optional
          })}
          type={'password' === type && showPassword ? 'text' : type}
          disabled={disabled}
        />
        <label className="input-label">
          {label}
          {optional && <span className="optional-text">({t('common.optional').toLowerCase()})</span>}
        </label>
        <div className="suffix-wrapper-row">
          {type === 'password' && showRevealPasswordButton && (
            <button
              type="button"
              className="toggle-button"
              onClick={() => setShowPassword((prev) => !prev)}
            >
              {!showPassword ? <EyeIcon /> : <EyeOffIcon />}
            </button>
          )}
        </div>
      </div>
      {helperText && (
        <span className="helper-text paragraph-xs">{helperText}</span>
      )}
      {error && <span className="error-text paragraph-xs">{error}</span>}
    </div>
  )
}

export default Text
