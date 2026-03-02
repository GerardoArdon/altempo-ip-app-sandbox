import React, { useState, useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import cn from 'classnames'
import { Modality, ModalityDates } from './useCalendarSelection'
import { BuildingIcon, LaptopIcon } from '@/components/Icons'

interface MultiCalendarProps {
  selectedDates: ModalityDates
  currentModality: Modality
  onModalityChange: (modality: Modality) => void
  onDateToggle: (date: Date) => void
  onDatesChange: (dates: Date[]) => void
  onDateRangeAdd?: (startDate: Date, endDate: Date) => void
  getDateModalities?: (date: Date) => Modality[]
  className?: string
  title?: string
  showQuickActions?: boolean
  showModalityToggle?: boolean
  disabled?: boolean
  initialDates?: ModalityDates // Add support for highlighting initially loaded dates
  enableMonthNavigation?: boolean // New: Enable month navigation
  enableDragSelection?: boolean // New: Enable drag-to-select
}

const MultiCalendar: React.FC<MultiCalendarProps> = ({
  selectedDates,
  currentModality,
  onModalityChange,
  onDateToggle,
  onDatesChange,
  onDateRangeAdd,
  getDateModalities,
  className = '',
  title,
  showQuickActions = true,
  showModalityToggle = true,
  disabled = false,
  initialDates,
  enableMonthNavigation = true,
  enableDragSelection = true
}) => {
  const { t, i18n } = useTranslation('availability')
  const [currentDate, setCurrentDate] = useState(new Date())
  const [isDragging, setIsDragging] = useState(false)
  const [dragStartDate, setDragStartDate] = useState<Date | null>(null)
  const [lastClickedDate, setLastClickedDate] = useState<Date | null>(null)

  // Month navigation functions
  const goToPreviousMonth = () => {
    setCurrentDate(prev => {
      const newDate = new Date(prev)
      newDate.setMonth(newDate.getMonth() - 1)
      return newDate
    })
  }

  const goToNextMonth = () => {
    setCurrentDate(prev => {
      const newDate = new Date(prev)
      newDate.setMonth(newDate.getMonth() + 1)
      return newDate
    })
  }

  const goToToday = () => {
    setCurrentDate(new Date())
  }

  // Get current month details
  const { year, month, monthName, daysInMonth, firstDayOfMonth } = useMemo(() => {
    const year = currentDate.getFullYear()
    const month = currentDate.getMonth()
    // Use current language for month name formatting
    const locale = i18n.language === 'es' ? 'es-ES' : 'en-US'
    const monthName = currentDate.toLocaleDateString(locale, { month: 'long' })
    const daysInMonth = new Date(year, month + 1, 0).getDate()
    const firstDayOfMonth = new Date(year, month, 1).getDay()

    return { year, month, monthName, daysInMonth, firstDayOfMonth }
  }, [currentDate, i18n.language])

  // Create calendar grid
  const calendarDays = useMemo(() => {
    const days: (number | null)[] = []
    
    // Add empty cells for days before month starts
    // Adjust for Spanish calendar (Monday = 0)
    const startPadding = firstDayOfMonth === 0 ? 6 : firstDayOfMonth - 1
    for (let i = 0; i < startPadding; i++) {
      days.push(null)
    }
    
    // Add all days of the month
    for (let day = 1; day <= daysInMonth; day++) {
      days.push(day)
    }
    
    return days
  }, [firstDayOfMonth, daysInMonth])

  // Check if a date is selected
  const isDateSelected = (day: number): boolean => {
    return selectedDates[currentModality].some(date => 
      date.getFullYear() === year &&
      date.getMonth() === month &&
      date.getDate() === day
    )
  }

  // Check if a date was initially loaded from the server
  const isInitialDate = (day: number): boolean => {
    if (!initialDates) return false
    
    return initialDates[currentModality].some(date => 
      date.getFullYear() === year &&
      date.getMonth() === month &&
      date.getDate() === day
    )
  }

  // Check if date is selected in any modality
  const getDateModalityInfo = (day: number) => {
    const date = new Date(year, month, day)
    
    // Use provided helper functions or fallback to local logic
    if (getDateModalities) {
      const modalities = getDateModalities(date)
      return {
        modalities,
        isOnSite: modalities.includes('on_site'),
        isVirtual: modalities.includes('virtual'),
        isBoth: modalities.length === 2,
        hasAny: modalities.length > 0
      }
    }
    
    // Fallback logic
    const isOnSite = selectedDates.on_site.some(d =>
      d.getFullYear() === year &&
      d.getMonth() === month &&
      d.getDate() === day
    )
    const isVirtual = selectedDates.virtual.some(d =>
      d.getFullYear() === year &&
      d.getMonth() === month &&
      d.getDate() === day
    )
    
    const modalities: Modality[] = []
    if (isOnSite) modalities.push('on_site')
    if (isVirtual) modalities.push('virtual')
    
    return {
      modalities,
      isOnSite,
      isVirtual,
      isBoth: isOnSite && isVirtual,
      hasAny: isOnSite || isVirtual
    }
  }

  // Check if date is in the past
  const isPastDate = (day: number): boolean => {
    const today = new Date()
    const dateToCheck = new Date(year, month, day)
    today.setHours(0, 0, 0, 0)
    dateToCheck.setHours(0, 0, 0, 0)
    return dateToCheck < today
  }

  // Handle day click
  const handleDayClick = (day: number, event: React.MouseEvent) => {
    if (disabled || isPastDate(day)) return

    const clickedDate = new Date(year, month, day)
    
    // Shift+Click for range selection
    if (enableDragSelection && event.shiftKey && lastClickedDate && onDateRangeAdd) {
      onDateRangeAdd(lastClickedDate, clickedDate)
    } else {
      onDateToggle(clickedDate)
    }
    
    setLastClickedDate(clickedDate)
  }

  // Handle mouse down for drag selection
  const handleMouseDown = (day: number) => {
    if (!enableDragSelection || disabled || isPastDate(day)) return
    
    const date = new Date(year, month, day)
    setIsDragging(true)
    setDragStartDate(date)
    setLastClickedDate(date)
  }

  // Handle mouse enter during drag
  const handleMouseEnter = (day: number) => {
    if (!enableDragSelection || !isDragging || !dragStartDate || disabled || isPastDate(day)) return
    
    const endDate = new Date(year, month, day)
    
    // If we have the range add function, use it
    if (onDateRangeAdd) {
      onDateRangeAdd(dragStartDate, endDate)
    }
  }

  // Handle mouse up to end drag
  const handleMouseUp = () => {
    if (!enableDragSelection) return
    setIsDragging(false)
    setDragStartDate(null)
  }

  // Add global mouse up listener
  React.useEffect(() => {
    if (!enableDragSelection) return
    
    document.addEventListener('mouseup', handleMouseUp)
    return () => {
      document.removeEventListener('mouseup', handleMouseUp)
    }
  }, [enableDragSelection])

  // Quick selection functions
  const selectWeekdays = () => {
    if (disabled) return
    const weekdays: Date[] = []
    for (let day = 1; day <= daysInMonth; day++) {
      const date = new Date(year, month, day)
      const dayOfWeek = date.getDay()
      // Monday = 1, Friday = 5
      if (dayOfWeek >= 1 && dayOfWeek <= 5 && !isPastDate(day)) {
        weekdays.push(date)
      }
    }
    onDatesChange(weekdays)
  }

  const selectWeekends = () => {
    if (disabled) return
    const weekends: Date[] = []
    for (let day = 1; day <= daysInMonth; day++) {
      const date = new Date(year, month, day)
      const dayOfWeek = date.getDay()
      // Saturday = 6, Sunday = 0
      if ((dayOfWeek === 0 || dayOfWeek === 6) && !isPastDate(day)) {
        weekends.push(date)
      }
    }
    onDatesChange(weekends)
  }

  const selectAll = () => {
    if (disabled) return
    const allDates: Date[] = []
    for (let day = 1; day <= daysInMonth; day++) {
      if (!isPastDate(day)) {
        allDates.push(new Date(year, month, day))
      }
    }
    onDatesChange(allDates)
  }

  const clearAll = () => {
    if (disabled) return
    onDatesChange([])
  }

  const weekDayLabels = [
    t('calendar.weekDays.mon'),
    t('calendar.weekDays.tue'),
    t('calendar.weekDays.wed'),
    t('calendar.weekDays.thu'),
    t('calendar.weekDays.fri'),
    t('calendar.weekDays.sat'),
    t('calendar.weekDays.sun')
  ]

  return (
    <div className={cn(
      'bg-white rounded-lg border border-gray-200 p-4',
      {
        'opacity-50 pointer-events-none': disabled
      },
      className
    )}>
      {/* Header */}
      <div className="flex flex-col items-center justify-between mb-4">
        {/* Month navigation */}
        {enableMonthNavigation && (
          <div className="flex items-center justify-between w-full mb-3">
            <button
              onClick={goToPreviousMonth}
              disabled={disabled}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              title={t('calendar.navigation.previousMonth')}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            
            <div className="flex flex-col items-center">
              <h3 className="text-lg font-semibold text-gray-900 capitalize">
                {monthName} {year}
              </h3>
              <button
                onClick={goToToday}
                disabled={disabled}
                className="text-xs text-violet-600 hover:text-violet-700 hover:underline disabled:opacity-50"
              >
                {t('calendar.navigation.goToToday')}
              </button>
            </div>
            
            <button
              onClick={goToNextMonth}
              disabled={disabled}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              title={t('calendar.navigation.nextMonth')}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        )}
        
        {!enableMonthNavigation && (
          <h3 className="text-lg font-semibold text-gray-900 capitalize">
            {title || `${monthName} ${year}`}
          </h3>
        )}
        
        {/* Modality Toggle */}
        {showModalityToggle && (
          <div className="flex items-center bg-gray-100 rounded-lg p-1 mb-2">
            <button
              onClick={() => onModalityChange('on_site')}
              className={cn(
                'px-3 py-1 text-sm font-medium rounded-md transition-all flex items-center gap-2',
                currentModality === 'on_site'
                  ? 'bg-[#36DCDC] text-gray-900 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              )}
            >
              <BuildingIcon size={14} />
              {t('calendar.modality.onSite')}
            </button>
            <button
              onClick={() => onModalityChange('virtual')}
              className={cn(
                'px-3 py-1 text-sm font-medium rounded-md transition-all flex items-center gap-2',
                currentModality === 'virtual'
                  ? 'bg-[#FDF0C8] text-amber-800 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              )}
            >
              <LaptopIcon size={14} />
              {t('calendar.modality.virtual')}
            </button>
          </div>
        )}
        
        <div className="flex items-center space-x-2 text-sm text-gray-600">
          <span>{t('calendar.daysSelected', { count: selectedDates[currentModality].length })}</span>
        </div>
      </div>

      {/* Quick Actions */}
      {showQuickActions && (
        <div className="flex flex-wrap gap-2 mb-4">
          <button
            onClick={selectWeekdays}
            disabled={disabled}
            className="px-3 py-1 text-xs border font-medium text-gray-700 border-[#36DCDC] bg-[#36DCDC]/10 hover:bg-[#36DCDC]/20 rounded-full transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {t('calendar.quickActions.weekdays')}
          </button>
          <button
            onClick={selectWeekends}
            disabled={disabled}
            className="px-3 py-1 text-xs border font-medium text-gray-700 border-[#36DCDC] bg-[#36DCDC]/10 hover:bg-[#36DCDC]/20 rounded-full transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {t('calendar.quickActions.weekends')}
          </button>
          <button
            onClick={selectAll}
            disabled={disabled}
            className="px-3 py-1 text-xs border font-medium text-gray-700 border-[#36DCDC] bg-[#36DCDC]/10 hover:bg-[#36DCDC]/20 rounded-full transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {t('calendar.quickActions.selectAll')}
          </button>
          <button
            onClick={clearAll}
            disabled={disabled}
            className="justify-self-end px-3 py-1 text-xs font-medium text-amber-800 bg-[#FDF0C8]/60 hover:bg-[#FDF0C8]/80 rounded-full transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {t('calendar.quickActions.clear')}
          </button>
        </div>
      )}

      {/* Calendar Grid */}
      <div className="grid grid-cols-7 gap-1">
        {/* Week day headers */}
        {weekDayLabels.map((label) => (
          <div
            key={label}
            className="h-8 flex items-center justify-center text-xs font-medium text-gray-500"
          >
            {label}
          </div>
        ))}

        {/* Calendar days */}
        {calendarDays.map((day, index) => {
          if (day === null) {
            return <div key={`empty-${index}`} className="h-10" />
          }

          const isSelected = isDateSelected(day)
          const modalityInfo = getDateModalityInfo(day)
          const isPast = isPastDate(day)
          const isInitiallyLoaded = isInitialDate(day)

          return (
            <button
              key={day}
              onClick={(e) => handleDayClick(day, e)}
              onMouseDown={() => handleMouseDown(day)}
              onMouseEnter={() => handleMouseEnter(day)}
              disabled={disabled || isPast}
              className={cn(
                'h-10 flex items-center justify-center text-sm font-medium rounded-lg transition-all relative select-none',
                {
                  // Current modality selected - with distinction for initially loaded
                  'bg-violet-600 text-white shadow-sm': isSelected && !isInitiallyLoaded,
                  'bg-violet-500 text-white shadow-sm ring-2 ring-violet-300 ring-offset-1': isSelected && isInitiallyLoaded,
                  
                  // Disabled states
                  'text-gray-300 cursor-not-allowed': isPast,
                  
                  // Default hover state
                  'text-gray-900 hover:bg-gray-100': !isPast && !isSelected && !disabled,
                  'focus:outline-none focus:ring-2 focus:ring-violet-500 focus:ring-offset-2': !isPast && !disabled,
                  
                  // Both modalities selected - special styling
                  'bg-gradient-to-r from-[#36DCDC] to-[#FDF0C8] text-gray-900 border-2 border-purple-500': modalityInfo.isBoth && !isSelected,
                  
                  // Only other modality selected
                  'bg-[#36DCDC]/20 text-[#36DCDC] border-2 border-[#36DCDC]/30': modalityInfo.isOnSite && !modalityInfo.isVirtual && currentModality === 'virtual',
                  'bg-[#FDF0C8]/60 text-amber-800 border-2 border-amber-300': modalityInfo.isVirtual && !modalityInfo.isOnSite && currentModality === 'on_site',
                }
              )}
            >
              {day}
              
              {/* Indicator for initially loaded dates */}
              {isInitiallyLoaded && isSelected && (
                <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2">
                  <div className="w-1 h-1 bg-white rounded-full opacity-75"></div>
                </div>
              )}
              
              {/* Indicators for different modalities */}
              {modalityInfo.isBoth && !isSelected && (
                <div className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-purple-600 flex items-center justify-center">
                  <span className="text-white text-[8px]">✓</span>
                </div>
              )}
              
              {modalityInfo.hasAny && !modalityInfo.isBoth && !isSelected && (
                <div className={cn(
                  'absolute -top-1 -right-1 w-4 h-4 rounded-full text-xs flex items-center justify-center',
                  modalityInfo.isOnSite ? 'bg-[#36DCDC]' : 'bg-amber-500'
                )}>
                  {modalityInfo.isOnSite ? (
                    <BuildingIcon size={10} color="white" />
                  ) : (
                    <LaptopIcon size={10} color="white" />
                  )}
                </div>
              )}
            </button>
          )
        })}
      </div>

      {/* Footer info */}
      <div className="mt-4 pt-3 border-t border-gray-100">
        <div className="flex flex-col space-y-2">
          <div className="flex items-center justify-between text-xs text-gray-500">
            {enableMonthNavigation ? (
              <span>{t('calendar.footer.useArrows')}</span>
            ) : (
              <span>{t('calendar.footer.onlyDaysOf', { month: monthName })}</span>
            )}
            <span>{t('calendar.footer.pastDaysDisabled')}</span>
          </div>
          
          {enableDragSelection && (
            <div className="text-xs text-gray-500 italic">
              {t('calendar.footer.dragHint')}
            </div>
          )}
          
          {/* Legend */}
          <div className="flex flex-wrap gap-4 text-xs text-gray-600">
            <div className="flex items-center gap-1">
              <div className="w-3 h-3 bg-violet-600 rounded-sm"></div>
              <span>{t('calendar.legend.new')}</span>
            </div>
            <div className="flex items-center gap-1">
              <div className="w-3 h-3 bg-violet-500 rounded-sm ring-1 ring-violet-300 ring-offset-1"></div>
              <span>{t('calendar.legend.saved')}</span>
            </div>
            <div className="flex items-center gap-1">
              <div className="w-3 h-3 bg-gradient-to-r from-[#36DCDC] to-[#FDF0C8] rounded-sm border border-purple-500"></div>
              <span>{t('calendar.legend.bothModalities')}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default MultiCalendar