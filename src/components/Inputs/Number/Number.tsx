import { useState, useEffect, useRef } from 'react'
import { useTranslation } from 'react-i18next'
import cn from 'classnames'
import styles from '../styles'

interface NumberInputProps {
  label?: string
  helperText?: string
  optional?: boolean
  error?: string
  className?: string
  disabled?: boolean
  min?: number
  max?: number
  step?: number
  decimals?: number
  value?: number
  onChange?: (value: number) => void
  onBlur?: (event: React.FocusEvent<HTMLInputElement>) => void
  onFocus?: (event: React.FocusEvent<HTMLInputElement>) => void
  placeholder?: string
  id?: string
  name?: string
}

const Number: React.FC<NumberInputProps> = ({
  label,
  helperText,
  optional = false,
  error,
  className,
  disabled,
  min,
  max,
  step = 1,
  decimals = 0,
  value = 0,
  onChange,
  onBlur,
  onFocus,
  placeholder,
  id,
  name,
  ...rest
}) => {
  const { t } = useTranslation('common')
  const [displayValue, setDisplayValue] = useState<string>('')
  const [isFocused, setIsFocused] = useState<boolean>(false)
  const inputRef = useRef<HTMLInputElement>(null)
  const isFirstDigitAfterZero = useRef<boolean>(false)

  // Convert number to display string
  const formatNumber = (num: number): string => {
    if (decimals === 0) {
      return Math.round(num).toString()
    }
    return num.toFixed(decimals)
  }

  // Parse display string to number
  const parseNumber = (str: string): number => {
    const parsed = parseFloat(str)
    return isNaN(parsed) ? 0 : parsed
  }

  // Update display value when prop value changes
  useEffect(() => {
    if (!isFocused) {
      setDisplayValue(formatNumber(value))
    }
  }, [value, decimals, isFocused])

  // Initialize display value
  useEffect(() => {
    setDisplayValue(formatNumber(value))
  }, [])

  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const inputValue = event.target.value
    
    // Allow empty string temporarily during editing
    if (inputValue === '') {
      setDisplayValue('0')
      isFirstDigitAfterZero.current = true
      onChange?.(0)
      return
    }

    // Handle first digit after zero
    if (isFirstDigitAfterZero.current && inputValue !== '0') {
      // If user types a digit when we have '0', replace the '0'
      const newValue = inputValue.replace(/^0+/, '') || '0'
      setDisplayValue(newValue)
      isFirstDigitAfterZero.current = false
      
      const numericValue = parseNumber(newValue)
      if (isValidNumber(numericValue)) {
        onChange?.(numericValue)
      }
      return
    }

    // Reset flag if we're not starting with zero anymore
    if (inputValue !== '0') {
      isFirstDigitAfterZero.current = false
    }

    // Validate input format (allow numbers, decimal point, minus sign)
    const validFormat = /^-?\d*\.?\d*$/.test(inputValue)
    if (!validFormat) {
      return
    }

    setDisplayValue(inputValue)
    
    const numericValue = parseNumber(inputValue)
    if (isValidNumber(numericValue)) {
      onChange?.(numericValue)
    }
  }

  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    const currentValue = displayValue
    
    // Handle backspace behavior
    if (event.key === 'Backspace') {
      // If we're about to delete everything, set flag for next input
      if (currentValue.length === 1) {
        isFirstDigitAfterZero.current = true
      }
    }

    // Handle delete key
    if (event.key === 'Delete') {
      const cursorPosition = inputRef.current?.selectionStart || 0
      if (cursorPosition === 0 && currentValue.length === 1) {
        isFirstDigitAfterZero.current = true
      }
    }

    // Allow: backspace, delete, tab, escape, enter, decimal point
    if ([8, 9, 27, 13, 46, 110, 190].indexOf(event.keyCode) !== -1 ||
        // Allow: Ctrl+A, Ctrl+C, Ctrl+V, Ctrl+X
        (event.keyCode === 65 && event.ctrlKey === true) ||
        (event.keyCode === 67 && event.ctrlKey === true) ||
        (event.keyCode === 86 && event.ctrlKey === true) ||
        (event.keyCode === 88 && event.ctrlKey === true) ||
        // Allow: home, end, left, right, down, up
        (event.keyCode >= 35 && event.keyCode <= 40)) {
      return
    }

    // Ensure that it is a number and stop the keypress
    if ((event.shiftKey || (event.keyCode < 48 || event.keyCode > 57)) && (event.keyCode < 96 || event.keyCode > 105)) {
      event.preventDefault()
    }
  }

  const handleFocus = (event: React.FocusEvent<HTMLInputElement>) => {
    setIsFocused(true)
    
    // If the value is 0, select all so user can immediately replace it
    if (displayValue === '0' || displayValue === formatNumber(0)) {
      setTimeout(() => {
        inputRef.current?.select()
        isFirstDigitAfterZero.current = true
      }, 0)
    }
    
    onFocus?.(event)
  }

  const handleBlur = (event: React.FocusEvent<HTMLInputElement>) => {
    setIsFocused(false)
    isFirstDigitAfterZero.current = false
    
    // Format the number properly on blur
    const numericValue = parseNumber(displayValue)
    const clampedValue = clampValue(numericValue)
    const formattedValue = formatNumber(clampedValue)
    
    setDisplayValue(formattedValue)
    
    if (clampedValue !== value) {
      onChange?.(clampedValue)
    }
    
    onBlur?.(event)
  }

  const isValidNumber = (num: number): boolean => {
    return !isNaN(num) && isFinite(num)
  }

  const clampValue = (num: number): number => {
    let clampedValue = num
    
    if (min !== undefined && clampedValue < min) {
      clampedValue = min
    }
    
    if (max !== undefined && clampedValue > max) {
      clampedValue = max
    }
    
    return clampedValue
  }

  return (
    <div className={cn(styles, 'text', className, { disabled })}>
      <div className="input-wrapper">
        <input
          {...rest}
          ref={inputRef}
          id={id}
          name={name}
          type="text"
          inputMode="numeric"
          value={displayValue}
          onChange={handleInputChange}
          onKeyDown={handleKeyDown}
          onFocus={handleFocus}
          onBlur={handleBlur}
          placeholder=""
          className={cn('input-field', {
            'has-error': error,
            'is-optional': optional
          })}
          disabled={disabled}
          min={min}
          max={max}
          step={step}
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
    </div>
  )
}

export default Number
