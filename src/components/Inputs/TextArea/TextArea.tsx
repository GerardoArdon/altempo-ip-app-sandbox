import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import cn from 'classnames'
import { TextAreaProps } from '@/types'
import styles from '../styles'

const TextArea: React.FC<TextAreaProps> = ({
  label,
  helperText,
  optional = false,
  error,
  className,
  characterLimit,
  value,
  onValueChange,
  ...rest
}) => {
  const { t } = useTranslation('common')
  const [characterLimitError, setCharacterLimitError] = useState<boolean>(false)

  const localOnChange = ({
    target
  }: React.ChangeEvent<HTMLTextAreaElement>) => {
    if (characterLimit) {
      if (target.value.length <= characterLimit) {
        onValueChange(target.value)
        if (characterLimitError) setCharacterLimitError(false)
      } else {
        if (value) setCharacterLimitError(true)
        onValueChange(target.value.slice(0, characterLimit))
      }
    } else {
      onValueChange(target.value)
    }
  }

  return (
    <div className={cn(styles, 'text-area', className)}>
      <div className="input-wrapper">
        <textarea
          {...rest}
          placeholder=""
          value={value}
          className={cn('input-field', {
            'has-error': error,
            'is-optional': optional
          })}
          onChange={localOnChange}
        />
        <label className="input-label">
          {label}
          {optional && <span className="optional-text">({t('common.optional').toLowerCase()})</span>}
        </label>
      </div>
      {helperText && (
        <span className="helper-text paragraph-xs">{helperText}</span>
      )}
      {error && <span className="error-text paragraph-xs">{error}</span>}
      <div className="limit-messages-container">
        {characterLimit && (
          <span
            className={cn('paragraph-xs', 'counter', {
              completed: value.length >= characterLimit
            })}
          >{`${value.length} / ${characterLimit}`}</span>
        )}
      </div>
    </div>
  )
}

export default TextArea
