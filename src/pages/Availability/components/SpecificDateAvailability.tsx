import React from 'react'
import { useTranslation } from 'react-i18next'
import MultiCalendar, { useCalendarSelection } from '@/components/Inputs/MultiCalendar'
import { DayScheduleEntry } from '@/types/availability.model'

interface SpecificDateAvailabilityProps {
  className?: string
  onDatesChange?: (payload: DayScheduleEntry[]) => void
  initialDayScheduleData?: DayScheduleEntry[]
}

const SpecificDateAvailability: React.FC<SpecificDateAvailabilityProps> = ({
  className = '',
  onDatesChange,
  initialDayScheduleData = []
}) => {
  const { t } = useTranslation('availability')
  const {
    selectedDates,
    initialDates,
    currentModality,
    setCurrentModality,
    toggleDate,
    setDates,
    addDateRange,
    getTotalSelectedCount,
    getApiPayload,
    getDateModalities,
    loadFromApiData
  } = useCalendarSelection()

  // Load initial data when component mounts or when initial data changes
  React.useEffect(() => {
    if (initialDayScheduleData && initialDayScheduleData.length > 0) {
      try {
        // Convert DayScheduleEntry[] to DateScheduleEntry[] for the calendar
        const convertedData = initialDayScheduleData.map(item => ({
          date: item.date,
          modality: item.modality as 'on_site' | 'virtual'
        }))
        loadFromApiData(convertedData)
      } catch (error) {
        console.error('Error loading initial day schedule data:', error)
        // Optionally, you could show an error message to the user here
      }
    }
  }, [initialDayScheduleData]) // Remove loadFromApiData from dependencies

  // Notify parent component when dates change
  React.useEffect(() => {
    const payload = getApiPayload()
    // Convert DateScheduleEntry[] to DayScheduleEntry[] if needed
    const convertedPayload: DayScheduleEntry[] = payload.map(item => ({
      date: item.date,
      modality: item.modality as 'on_site' | 'virtual'
    }))
    onDatesChange?.(convertedPayload)
  }, [selectedDates]) // Remove getApiPayload and onDatesChange from dependencies

  return (
    <div className={`space-y-4 max-w-[100%] md:max-w-[50%] ${className}`}>
      <div className="border border-gray-200 rounded-lg p-4 bg-gray-50">
        <div className="flex items-center justify-between mb-2">
          <h3 className="font-semibold text-gray-900">
            {t('specificDates.title')}
          </h3>
          <div className="flex items-center gap-4 text-sm text-gray-600">
            <span>{t('specificDates.daysSelected', { count: getTotalSelectedCount() })}</span>
            {(initialDates.on_site.length > 0 || initialDates.virtual.length > 0) && (
              <span className="text-xs text-green-600 bg-green-50 px-2 py-1 rounded-full">
                {initialDates.on_site.length + initialDates.virtual.length} {t('specificDates.daysSaved')}
              </span>
            )}
          </div>
        </div>
        <p className="text-sm text-gray-600 mb-4">
          {t('specificDates.description')}
        </p>
      </div>

      <MultiCalendar
        selectedDates={selectedDates}
        currentModality={currentModality}
        onModalityChange={setCurrentModality}
        onDateToggle={toggleDate}
        onDatesChange={setDates}
        onDateRangeAdd={addDateRange}
        getDateModalities={getDateModalities}
        initialDates={initialDates}
        title={t('specificDates.selectDaysTitle')}
        showQuickActions={true}
        showModalityToggle={true}
        enableMonthNavigation={true}
        enableDragSelection={true}
      />
    </div>
  )
}

export default SpecificDateAvailability
