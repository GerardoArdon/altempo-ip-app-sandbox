import React from 'react'
import { useTranslation } from 'react-i18next'
import { Buttons, Inputs } from '@/components'
import ValidationDisplay from './ValidationDisplay'
import QuickActions from './QuickActions'
import { Weekday } from '../store/service.store'

type Period = 'AM' | 'PM'

interface TimeRange {
  id: string
  from: string
  fromPeriod: Period
  to: string
  toPeriod: Period
}

interface DayScheduleProps {
  day: string
  id: string
  active: boolean
  onToggle: (active: boolean) => void
  ranges: TimeRange[]
  onChangeRange: (id: string, data: Partial<TimeRange>) => void
  onAddRange: () => void
  onRemoveRange: (id: string) => void
}

export const DaySchedule: React.FC<DayScheduleProps> = ({
  day,
  id,
  active,
  onToggle,
  ranges,
  onChangeRange,
  onAddRange,
  onRemoveRange
}) => {
  const { t } = useTranslation('availability')
  const weekdayName = day as Weekday
  
  // Get translated day name
  const dayKey = day.toLowerCase() as 'monday' | 'tuesday' | 'wednesday' | 'thursday' | 'friday' | 'saturday' | 'sunday'
  const translatedDayName = t(`days.${dayKey}`)
  
  return (
    <div className="w-full">
      <div className="flex items-center justify-between py-2 w-full border-b border-gray-200">
        <div className="flex items-center space-x-2">
          <Buttons.CheckboxButton
            id={id}
            checked={active}
            onChange={() => onToggle(!active)}
          />
          <label htmlFor={id} className="text-gray-800 font-medium">
            {translatedDayName}
          </label>
        </div>
        
        {active && (
          <QuickActions day={weekdayName} className="ml-4" />
        )}
      </div>
      
      <div className="p-3">
        {active && (
          <>
            <div className="flex flex-wrap items-start gap-3 mb-3">
              {ranges.map((range) => (
                <div key={range.id} className="flex flex-col">
                  <div className="flex gap-3 items-center">
                    <Inputs.TimeInput
                      label={t('timeLabels.from')}
                      value={range.from}
                      period={range.fromPeriod}
                      onTimeChange={(val) => onChangeRange(range.id, { from: val })}
                      onPeriodChange={(val) =>
                        onChangeRange(range.id, { fromPeriod: val })
                      }
                    />
                    <Inputs.TimeInput
                      label={t('timeLabels.to')}
                      value={range.to}
                      period={range.toPeriod}
                      onTimeChange={(val) => onChangeRange(range.id, { to: val })}
                      onPeriodChange={(val) =>
                        onChangeRange(range.id, { toPeriod: val })
                      }
                    />

                    <button
                      onClick={() => onRemoveRange(range.id)}
                      className="text-gray-400 hover:text-red-500 px-2 py-1 text-sm"
                    >
                      🗑️
                    </button>
                  </div>
                  
                  {/* Range-specific validation */}
                  <ValidationDisplay 
                    day={weekdayName} 
                    rangeId={range.id}
                    className="mt-1"
                  />
                </div>
              ))}

              {ranges.length < 4 && (
                <button
                  onClick={onAddRange}
                  className="w-14 h-14 flex items-center justify-center rounded-md bg-main-100 hover:bg-main-200 text-main-500 text-2xl transition-colors"
                  title={t('actions.addTimeSlotTitle')}
                >
                  +
                </button>
              )}
            </div>
            
            {/* Day-level validation */}
            <ValidationDisplay day={weekdayName} />
          </>
        )}
      </div>
    </div>
  )
}
