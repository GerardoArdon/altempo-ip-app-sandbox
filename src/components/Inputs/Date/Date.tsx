import { useState, useRef, useEffect, useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import cn from 'classnames'
import { DatePickerProps } from '@/types'
import styles from '../styles'

import CalendarIcon from '@assets/icons/calendar.svg?react'
import ChevronRightArrow from '@assets/icons/chevron-right-arrow.svg?react'
import ChevronLeftArrow from '@assets/icons/chevron-left-arrow.svg?react'

const DatePicker: React.FC<DatePickerProps> = ({
  label,
  helperText,
  error,
  value,
  onChange,
  className,
  optional = false,
  closeOnSelect = true,
  lockFutureDates = false,
  lockPastDates = false
}) => {
  const { t } = useTranslation('common')
  const [isOpen, setIsOpen] = useState(false)
  const [currentMonth, setCurrentMonth] = useState(value || new Date())
  const [showYearSelector, setShowYearSelector] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)
  const yearSelectorRef = useRef<HTMLDivElement>(null)
  const selectedYearRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false)
        setShowYearSelector(false)
      } else if (
        yearSelectorRef.current &&
        !yearSelectorRef.current.contains(event.target as Node) &&
        !(event.target as HTMLElement).closest('.year-selector-btn')
      ) {
        setShowYearSelector(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  useEffect(() => {
    if (showYearSelector && selectedYearRef.current) {
      selectedYearRef.current.scrollIntoView({
        block: 'center',
        behavior: 'auto'
      })
    }
  }, [showYearSelector])

  // Sincronizar currentMonth cuando value cambia externamente
  useEffect(() => {
    if (value) {
      setCurrentMonth(value)
    }
  }, [value])

  const getDaysInMonth = useMemo(() => {
    return (date: Date) => {
      const year = date.getFullYear()
      const month = date.getMonth()
      const daysInMonth = new Date(year, month + 1, 0).getDate()
      const firstDayOfMonth = new Date(year, month, 1).getDay()

      const days: Date[] = []

      for (let i = firstDayOfMonth - 1; i >= 0; i--) {
        days.push(new Date(year, month, -i))
      }

      for (let i = 1; i <= daysInMonth; i++) {
        days.push(new Date(year, month, i))
      }

      const remainingDays = 42 - days.length
      for (let i = 1; i <= remainingDays; i++) {
        days.push(new Date(year, month + 1, i))
      }

      return days
    }
  }, [])

  const formatDate = (date: Date) =>
    date.toLocaleDateString('es-ES', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    })

  const handleMonthChange = (increment: number) => {
    setCurrentMonth(
      new Date(currentMonth.getFullYear(), currentMonth.getMonth() + increment)
    )
  }

  const handleYearChange = (year: number) => {
    setCurrentMonth(new Date(year, currentMonth.getMonth(), 1))
    setShowYearSelector(false)
  }

  const generateYearOptions = () => {
    const currentYear = new Date().getFullYear()
    const years: number[] = []
    // Generar lista de años desde 100 años atrás hasta 100 años adelante
    for (let i = currentYear - 100; i <= currentYear + 100; i++) {
      years.push(i)
    }
    return years
  }

  const isToday = (date: Date) => {
    const today = new Date()
    return date.toDateString() === today.toDateString()
  }

  const isSelected = (date: Date) =>
    value?.toDateString() === date.toDateString()

  const isSameMonth = (date: Date) =>
    date.getMonth() === currentMonth.getMonth()

  const weekDays = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb']
  const monthNames = [
    'Enero',
    'Febrero',
    'Marzo',
    'Abril',
    'Mayo',
    'Junio',
    'Julio',
    'Agosto',
    'Septiembre',
    'Octubre',
    'Noviembre',
    'Diciembre'
  ]

  const isDateDisabled = (date: Date) => {
    // Validación: si ambos locks están activos, solo hoy es válido
    if (lockFutureDates && lockPastDates) {
      const today = new Date()
      today.setHours(0, 0, 0, 0)
      const dateToCheck = new Date(date)
      dateToCheck.setHours(0, 0, 0, 0)
      return dateToCheck.getTime() !== today.getTime()
    }

    const today = new Date()
    today.setHours(0, 0, 0, 0)
    
    // Crear una copia para no mutar la fecha original
    const dateToCheck = new Date(date)
    dateToCheck.setHours(0, 0, 0, 0)
    
    return (lockFutureDates && dateToCheck > today) || (lockPastDates && dateToCheck < today)
  }

  return (
    <div ref={containerRef} className={cn(styles, 'date', className)}>
      <div
        className={cn('input-wrapper', 'datepicker-input', {
          'is-open': isOpen
        })}
        onClick={() => setIsOpen(!isOpen)}
      >
        <div className="input-content">
          {value && <span className="selected-value">{formatDate(value)}</span>}
          <span
            className={cn('input-label', {
              'exist-selected-value': value
            })}
          >
            {label}
            <span className="optional-text">(DD/MM/AAAA)</span>
            {optional && <span className="optional-text">({t('common.optional').toLowerCase()})</span>}
          </span>
        </div>
        <CalendarIcon />
      </div>
      {helperText && (
        <span className="helper-text paragraph-xs">{helperText}</span>
      )}
      {error && <span className="error-text paragraph-xs">{error}</span>}

      {isOpen && (
        <div className="calendar-dropdown">
          <div className="calendar-header">
            <button
              className="month-nav-btn"
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                handleMonthChange(-1)
              }}
            >
              <ChevronLeftArrow />
            </button>
            <div className="month-year-selector">
              <span className="current-month">
                {monthNames[currentMonth.getMonth()]}
              </span>
              <button
                className="year-selector-btn"
                type="button"
                onClick={(e) => {
                  e.stopPropagation()
                  setShowYearSelector(!showYearSelector)
                }}
              >
                {currentMonth.getFullYear()}
              </button>
              {showYearSelector && (
                <div className="year-selector-dropdown" ref={yearSelectorRef}>
                  <div className="year-selector-content">
                    {generateYearOptions().map((year) => (
                      <button
                        key={year}
                        ref={
                          year === currentMonth.getFullYear()
                            ? selectedYearRef
                            : null
                        }
                        className={cn('year-option', {
                          'is-current': year === currentMonth.getFullYear()
                        })}
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation()
                          handleYearChange(year)
                        }}
                      >
                        {year}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
            <button
              className="month-nav-btn"
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                handleMonthChange(1)
              }}
            >
              <ChevronRightArrow />
            </button>
          </div>
          <div className="calendar-grid">
            {weekDays.map((day) => (
              <div key={day} className="weekday">
                {day}
              </div>
            ))}
            {getDaysInMonth(currentMonth).map((date, index) => (
              <button
                key={index}
                className={cn('day-btn', {
                  'is-today': isToday(date),
                  'is-selected': isSelected(date),
                  'other-month': !isSameMonth(date),
                  'is-disabled': isDateDisabled(date)
                })}
                type="button"
                onClick={(e) => {
                  e.stopPropagation()
                  if (isDateDisabled(date)) return
                  onChange?.(date)
                  if (closeOnSelect) setIsOpen(false)
                }}
              >
                {date.getDate()}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default DatePicker
