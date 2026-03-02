import React from 'react'
import cn from 'classnames'

interface TimePickerProps {
  label?: string
  value: string
  period: 'AM' | 'PM'
  onTimeChange: (value: string) => void
  onPeriodChange: (value: 'AM' | 'PM') => void
  name?: string
  id?: string
  className?: string
}

const TimeInput: React.FC<TimePickerProps> = ({
  label = '',
  value,
  period,
  onTimeChange,
  onPeriodChange,
  name,
  id,
  className
}) => {
  // State to track the raw digits being typed (this is our source of truth)
  const [digits, setDigits] = React.useState<string>('')

  // Convert current time value back to digits when props change
  React.useEffect(() => {
    // Only sync from props when component first mounts or when we don't have local state
    if (!digits && value && value !== '00:00') {
      const rawDigits = value.replace(/[^0-9]/g, '')
      // Convert 12-hour back to our format if needed
      if (rawDigits.startsWith('12')) {
        // 12:XX might be 00XX in our digit system
        setDigits(rawDigits)
      } else {
        setDigits(rawDigits)
      }
    }
  }, [value, digits])

  // Format digits into time display (reverse order: minutes first, then hours)
  const formatTime = (digitString: string): string => {
    if (!digitString || digitString === '') {
      return '00:00'
    }
    
    let formattedTime = ''
    
    if (digitString.length === 1) {
      // "3" -> "00:03"
      formattedTime = `00:0${digitString}`
    } else if (digitString.length === 2) {
      // "30" -> "00:30"
      const mins = Math.min(parseInt(digitString), 59)
      formattedTime = `00:${mins.toString().padStart(2, '0')}`
    } else if (digitString.length === 3) {
      // "930" -> "09:30"
      const hour = digitString[0]
      const mins = Math.min(parseInt(digitString.slice(1)), 59)
      formattedTime = `0${hour}:${mins.toString().padStart(2, '0')}`
    } else {
      // "1230" -> "12:30"
      const hours = Math.min(parseInt(digitString.slice(0, 2)), 12)
      const mins = Math.min(parseInt(digitString.slice(2)), 59)
      formattedTime = `${hours.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}`
    }
    
    return formattedTime
  }

  return (
    <div
      className={cn(
        'border border-gray-300 rounded-lg px-3 py-1.5 flex flex-col text-sm w-64',
        className
      )}
    >
      {label && (
        <label className="text-xs text-main-500 mb-1 font-medium flex items-center gap-1">
          {label}
        </label>
      )}
      <div className="flex items-center justify-between">
        <input
          type="text"
          name={name}
          id={id}
          value={formatTime(digits)}
          onChange={() => {
            // Prevent default onChange behavior - we handle everything in onKeyDown
          }}
          onKeyDown={(e) => {
            if (e.key === 'Backspace') {
              e.preventDefault()
              const newDigits = digits.slice(0, -1)
              setDigits(newDigits)
              const formatted = formatTime(newDigits)
              onTimeChange(formatted)
            } else if (/^[0-9]$/.test(e.key)) {
              e.preventDefault()
              const newDigits = (digits + e.key).slice(0, 4)
              setDigits(newDigits)
              const formatted = formatTime(newDigits)
              onTimeChange(formatted)
            } else if (!['Tab', 'Enter', 'ArrowLeft', 'ArrowRight'].includes(e.key)) {
              e.preventDefault()
            }
          }}
          onFocus={() => {
            // Clear selection behavior for now to avoid conflicts
            // e.target.select()
          }}
          onPaste={(e) => {
            e.preventDefault()
            const pastedText = e.clipboardData.getData('text')
            const pastedDigits = pastedText.replace(/[^0-9]/g, '').slice(0, 4)
            if (pastedDigits) {
              setDigits(pastedDigits)
              const formatted = formatTime(pastedDigits)
              onTimeChange(formatted)
            }
          }}
          placeholder="00:00"
          className="text-base text-gray-800 font-medium focus:outline-none w-20 text-center"
        />

        <div className="flex items-center space-x-1 ml-2">
          <button
            type="button"
            onClick={() => onPeriodChange('AM')}
            className={cn(
              'text-lg font-semibold',
              period === 'AM' ? 'text-main-500' : 'text-gray-400'
            )}
          >
            AM
          </button>
          <span className="text-gray-300 text-sm">/</span>
          <button
            type="button"
            onClick={() => onPeriodChange('PM')}
            className={cn(
              'text-lg font-semibold',
              period === 'PM' ? 'text-main-500' : 'text-gray-400'
            )}
          >
            PM
          </button>
        </div>
      </div>
    </div>
  )
}

export default TimeInput
