import React, { useState } from 'react'
import { useTranslation } from 'react-i18next'
import cn from 'classnames'
import styles from './styles'

interface TimePickerProps {
  label?: string
  value?: Date
  onChange?: (date: Date) => void
  error?: string
  helperText?: string
  className?: string
  optional?: boolean
}

const TimePicker: React.FC<TimePickerProps> = ({
  label,
  value,
  onChange,
  error,
  helperText,
  className,
  optional
}) => {
  const { t } = useTranslation('common')
  const [hour, setHour] = useState(value?.getHours() ?? 0)
  const [minute, setMinute] = useState(value?.getMinutes() ?? 0)

  const handleTimeChange = (newHour: number, newMinute: number) => {
    const date = value ? new Date(value) : new Date()
    date.setHours(newHour)
    date.setMinutes(newMinute)
    setHour(newHour)
    setMinute(newMinute)
    onChange?.(date)
  }

  const generateOptions = (range: number) =>
    Array.from({ length: range }, (_, i) => i.toString().padStart(2, '0'))

  return (
    <div className={cn(styles, 'time-picker', className)}>
      <label className="input-label">
        {label}
        {optional && <span className="optional-text">({t('common.optional').toLowerCase()})</span>}
      </label>
      <div className="input-wrapper">
        <select
          className="time-select"
          value={hour.toString().padStart(2, '0')}
          onChange={(e) => handleTimeChange(Number(e.target.value), minute)}
        >
          {generateOptions(24).map((h) => (
            <option key={h} value={h}>
              {h}
            </option>
          ))}
        </select>
        <span className="time-separator">:</span>
        <select
          className="time-select"
          value={minute.toString().padStart(2, '0')}
          onChange={(e) => handleTimeChange(hour, Number(e.target.value))}
        >
          {generateOptions(60).map((m) => (
            <option key={m} value={m}>
              {m}
            </option>
          ))}
        </select>
      </div>
      {helperText && <span className="helper-text">{helperText}</span>}
      {error && <span className="error-text">{error}</span>}
    </div>
  )
}

export default TimePicker
