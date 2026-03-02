import React, { useState, useEffect } from 'react'
import Select from '@/components/Inputs/Select'
import { TimeZone, TimeZoneOption } from '@/types/timezone.model'
import { fetchTimeZones } from '@/services/timezoneService'
import AuthApi from '@/services/authServices'
import { useTranslation } from 'react-i18next'

interface TimeZoneSelectorProps {
  label?: string
  helperText?: string
  error?: string
  selectedTimezone?: TimeZoneOption | null
  onTimezoneChange?: (timezone: TimeZoneOption) => void
  optional?: boolean
  className?: string
}

const TimeZoneSelector: React.FC<TimeZoneSelectorProps> = ({
  label = 'Zona Horaria',
  helperText,
  error,
  selectedTimezone,
  onTimezoneChange,
  optional = false,
  className = ''
}) => {
  const { t } = useTranslation('availability')
  const [timezones, setTimezones] = useState<TimeZone[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [fetchError, setFetchError] = useState<string | null>(null)
  const [isUpdating, setIsUpdating] = useState(false)

  useEffect(() => {
    loadTimezones()
  }, [])

  const loadTimezones = async () => {
    setIsLoading(true)
    setFetchError(null)
    
    try {
      const data = await fetchTimeZones()
      setTimezones(data.timezones)
    } catch (err) {
      console.error('Error loading timezones:', err)
      setFetchError(t('timezone.error'))
    } finally {
      setIsLoading(false)
    }
  }

  // Transform timezones to Select options format
  // Using the 'display' field which already includes the offset
  const timezoneOptions: TimeZoneOption[] = timezones.map((tz) => ({
    value: tz.value,
    label: tz.display // e.g., "America/New York (UTC-0400)"
  }))

  // Handle timezone selection
  const handleTimezoneChange = async (option: TimeZoneOption) => {
    // Call the parent callback first
    onTimezoneChange?.(option)
    
    // Update the profile in the backend
    setIsUpdating(true)
    try {
      await AuthApi.updateProfile({ timezone: option.value as string })
    } catch (err) {
      console.error('Error updating timezone in profile:', err)
      // Optionally show an error toast/notification here
    } finally {
      setIsUpdating(false)
    }
  }

  if (isLoading) {
    return (
      <div className={className}>
        <div className="flex items-center gap-2 text-gray-500">
          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-violet-600"></div>
          <span className="text-sm">{t('timezone.loading')}</span>
        </div>
      </div>
    )
  }

  if (fetchError) {
    return (
      <div className={className}>
        <div className="text-red-600 text-sm">
          {fetchError}
          <button 
            onClick={loadTimezones}
            className="ml-2 text-violet-600 hover:underline"
          >
            {t('common:buttons.retry', 'Reintentar')}
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="relative">
      <Select
        label={label}
        helperText={helperText}
        error={error}
        options={timezoneOptions}
        selectedValue={selectedTimezone ?? undefined }
        onSelectChange={handleTimezoneChange}
        optional={optional}
        searchPlaceholder={t('timezone.searchPlaceholder')}
        className={className}
        closeOnSelect={true}
      />
      {isUpdating && (
        <div className="absolute inset-0 bg-white bg-opacity-50 flex items-center justify-center pointer-events-none">
          <div className="flex items-center gap-2 text-violet-600">
            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-violet-600"></div>
            <span className="text-sm">{t('common:actions.updating', 'Actualizando...')}</span>
          </div>
        </div>
      )}
    </div>
  )
}

export default TimeZoneSelector