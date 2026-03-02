import React, { useState, useEffect, useRef } from 'react'
import { useTranslation } from 'react-i18next'
import { useScheduleStore, Weekday } from '../store/service.store'
import { useScheduleValidation } from '../hooks/useScheduleValidation'

interface QuickActionsProps {
  day: Weekday
  className?: string
}

const QuickActions: React.FC<QuickActionsProps> = ({ day, className = '' }) => {
  const { t } = useTranslation('availability')
  const { 
    setQuickSchedule, 
    clearDay, 
    copyDaySchedule,
    schedule 
  } = useScheduleStore()
  
  const { isDayValid } = useScheduleValidation()
  const [showCopyMenu, setShowCopyMenu] = useState(false)
  const menuRef = useRef<HTMLDivElement>(null)
  
  // Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setShowCopyMenu(false)
      }
    }

    if (showCopyMenu) {
      document.addEventListener('mousedown', handleClickOutside)
      return () => {
        document.removeEventListener('mousedown', handleClickOutside)
      }
    }
  }, [showCopyMenu])
  
  // Use English day names internally (for API compatibility)
  const weekdays: Weekday[] = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']
  const otherDays = weekdays.filter(d => d !== day)
  const dayIsValid = isDayValid(day)
  const hasRanges = schedule[day].ranges.length > 0
  
  const handleCopyToDay = (targetDay: Weekday) => {
    copyDaySchedule(day, [targetDay])
    setShowCopyMenu(false)
  }
  
  const handleCopyToMultiple = () => {
    // Copy to all weekdays (Monday-Friday) excluding current day
    const weekdayNames: Weekday[] = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday']
    const targetDays = weekdayNames.filter(d => d !== day)
    copyDaySchedule(day, targetDays)
    setShowCopyMenu(false)
  }
  
  return (
    <div className={`flex flex-wrap gap-2 ${className}`}>
      {/* Quick Schedule Buttons */}
      <div className="flex gap-1">
        <button
          onClick={() => setQuickSchedule(day, 'morning')}
          className="px-2 py-1 text-xs bg-blue-100 text-blue-700 rounded hover:bg-blue-200 transition-colors"
        >
          {t('timeLabels.morning')}
        </button>
        <button
          onClick={() => setQuickSchedule(day, 'afternoon')}
          className="px-2 py-1 text-xs bg-green-100 text-green-700 rounded hover:bg-green-200 transition-colors"
        >
          {t('timeLabels.afternoon')}
        </button>
        <button
          onClick={() => setQuickSchedule(day, 'evening')}
          className="px-2 py-1 text-xs bg-purple-100 text-purple-700 rounded hover:bg-purple-200 transition-colors"
        >
          {t('timeLabels.night')}
        </button>
        <button
          onClick={() => setQuickSchedule(day, 'full-day')}
          className="px-2 py-1 text-xs bg-amber-100 text-amber-700 rounded hover:bg-amber-200 transition-colors"
        >
          {t('timeLabels.allDay')}
        </button>
      </div>
      
      {/* Action Buttons */}
      {hasRanges && (
        <div className="flex gap-1">
         <button
            onClick={() => clearDay(day)}
            className="px-2 py-1 text-xs border border-violet-700 text-violet-700 rounded hover:bg-red-200 transition-colors"
          >
            {t('actions.clear')}
          </button>
        </div>
      )}
      
      {/* Copy Menu */}
      {dayIsValid && hasRanges && (
        <div className="relative" ref={menuRef}>
          <button
            onClick={() => setShowCopyMenu(!showCopyMenu)}
            className="px-2 py-1 text-xs border border-violet-700 text-violet-700 rounded hover:bg-indigo-200 transition-colors"
          >
            {t('actions.copy')}
          </button>
          
          {showCopyMenu && (
            <div className="absolute top-full right-0 mt-1 bg-white border border-gray-200 rounded-lg shadow-lg z-20 min-w-[160px] max-w-[200px]">
              <div className="p-2">
                <div className="text-xs font-medium text-gray-700 mb-2">{t('actions.copyTo')}</div>
                <div className="space-y-1 max-h-48 overflow-y-auto">
                  <button
                    onClick={handleCopyToMultiple}
                    className="w-full text-left px-2 py-1 text-xs text-indigo-600 hover:bg-indigo-50 rounded transition-colors"
                  >
                    {t('actions.mondayToFriday')}
                  </button>
                  <hr className="my-1 border-gray-200" />
                  {otherDays.map((targetDay) => {
                    const dayKey = targetDay.toLowerCase() as 'monday' | 'tuesday' | 'wednesday' | 'thursday' | 'friday' | 'saturday' | 'sunday'
                    return (
                      <button
                        key={targetDay}
                        onClick={() => handleCopyToDay(targetDay)}
                        className="w-full text-left px-2 py-1 text-xs text-gray-600 hover:bg-gray-50 rounded transition-colors"
                      >
                        {t(`days.${dayKey}`)}
                      </button>
                    )
                  })}
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

export default QuickActions
