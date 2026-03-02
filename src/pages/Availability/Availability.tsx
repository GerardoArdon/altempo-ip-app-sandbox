import cn from 'classnames'
import { CommonPageProps } from '@/types'
import { Footer, TimeZoneSelector, LanguageSwitcher } from '@/components'
import styles from './styles'
import TitleHeader from '@/components/Title'
import { useState, useEffect } from 'react'
import { DaySchedule } from './components/DaySchedule'
import SpecificDateAvailability from './components/SpecificDateAvailability'
import ValidationDisplay from './components/ValidationDisplay'
import { weekdays } from './data/data'
import { useScheduleStore } from './store/service.store'
import AvailabilityToggle from '@/components/AvailabilityToggle'
import { DayScheduleEntry } from '@/types/availability.model'
import { useAuthStore } from '@/store/authStore'
import { InfoCallout } from '@/components/Callouts'
import { TimeZoneOption } from '@/types/timezone.model'
import { useTranslation } from 'react-i18next'
import { useOnboardingNavigation } from '@/hooks'

const Welcome: React.FC<CommonPageProps> = () => {
  const { t } = useTranslation(['availability', 'common'])
  const { completeCurrentStep } = useOnboardingNavigation()
  const [selectedTimezone, setSelectedTimezone] = useState<TimeZoneOption | null>(null)
  const [dayScheduleData, setDayScheduleData] = useState<DayScheduleEntry[]>([])
  const [isSaving, setIsSaving] = useState(false)

  // Get the current music project ID from auth store
  const { musicProjectId, user } = useAuthStore()

  const {
    schedule,
    loading,
    error,
    dayScheduleData: initialDayScheduleData,
    loadedProjectId,
    toggleDay,
    addRange,
    updateRange,
    removeRange,
    loadAvailability,
    saveAvailability,
    resetSchedule
  } = useScheduleStore()

  // Initialize dayScheduleData from store when available
  useEffect(() => {
    if (initialDayScheduleData && initialDayScheduleData.length > 0 && dayScheduleData.length === 0) {
      setDayScheduleData(initialDayScheduleData)
    }
  }, [initialDayScheduleData, dayScheduleData.length])

  // Reset local state when switching projects
  useEffect(() => {
    if (musicProjectId && loadedProjectId && loadedProjectId !== musicProjectId.toString()) {
      setDayScheduleData([])
    }
  }, [musicProjectId, loadedProjectId])

  // Load availability data when component mounts and musicProjectId is available
  useEffect(() => {
    if (musicProjectId) {
      const projectIdString = musicProjectId.toString()
      
      // Check if we need to load data
      if (loadedProjectId !== projectIdString) {
        
        loadAvailability(projectIdString)
      }
    } else if (loadedProjectId) {
      // If musicProjectId becomes null but we had data loaded, reset
      resetSchedule()
    }
  }, [musicProjectId, loadedProjectId, loadAvailability, resetSchedule])

  // Handle calendar date changes
  const handleDatesChange = (payload: DayScheduleEntry[]) => {
    setDayScheduleData(payload)
  }

  // Save all availability data
  const handleSave = async () => {
    if (!musicProjectId) return
    
    setIsSaving(true)
    try {
      await saveAvailability(musicProjectId.toString(), dayScheduleData)
      // Show success message
      
      // Complete onboarding step if in onboarding flow
      await completeCurrentStep({
        showContinuePrompt: true,
        autoRedirect: false
      })
    } catch (error) {
      console.error('Error saving availability:', error)
      // Show error message (you can add a toast notification here)
    } finally {
      setIsSaving(false)
    }
  }

  return (
    <div className={cn(styles)}>
      <AvailabilityToggle />
      
      {/* Language Switcher - Top right corner */}
      <div className="flex justify-end mb-4">
        <LanguageSwitcher variant="inline" />
      </div>
      
      <TitleHeader
        title={t('availability:title')}
        description={t('availability:description')}
      />

      {/* Loading State */}
      {loading && (
        <div className="flex items-center justify-center py-8">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-violet-600"></div>
          <span className="ml-2 text-gray-600">{t('availability:messages.loadingAvailability')}</span>
        </div>
      )}

      {/* Error State - only show for non-404 errors */}
      {error && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-4">
          <div className="flex">
            <div className="text-red-400">⚠️</div>
            <div className="ml-3">
              <h3 className="text-sm font-medium text-red-800">{t('common:errors.generic')}</h3>
              <div className="mt-2 text-sm text-red-700">{error}</div>
            </div>
          </div>
        </div>
      )}

      {/* First time setup message for new users */}
      {!loading && !error && loadedProjectId && musicProjectId && !initialDayScheduleData?.length && 
       !Object.values(schedule).some(day => day.active || day.ranges.length > 0) && (
        <InfoCallout
          title={t('availability:messages.firstTimeSetup')}
          text={t('availability:messages.firstTimeDescription')}
        />
      )}

      {!loading && (
        <>
          <div className="border border-gray-200 rounded-lg p-4 flex items-start justify-between bg-gray-50 gap-4 w-full mb-1">
            <div className="w-1/2 pr-4">
              <p className="font-semibold text-lg text-gray-900">
                {t('availability:generalAvailability.title')}
              </p>
              <p className="text-sm text-gray-500 mt-1 leading-snug">
                {t('availability:generalAvailability.description')}
              </p>
            </div>

            <div className="w-1/2 mt-2">
              <TimeZoneSelector
                label={t('availability:timezone.label')}
                selectedTimezone={selectedTimezone ?? { value: user?.timezone || 'UTC', label: user?.timezone.replace('_', ' ') || 'UTC' }}
                onTimezoneChange={setSelectedTimezone}
                className="w-full"
              />
            </div>
          </div>

          <div className="w-full">
            {/* Global validation summary */}
            <div className="mb-4">
              <ValidationDisplay showSummary={true} />
              <ValidationDisplay />
            </div>
            
            {weekdays.map((day) => (
              <DaySchedule
                key={day}
                id={day.toLowerCase()}
                day={day}
                active={schedule[day].active}
                onToggle={() => toggleDay(day)}
                ranges={schedule[day].ranges}
                onAddRange={() => addRange(day)}
                onChangeRange={(id, data) => updateRange(day, id, data)}
                onRemoveRange={(id) => removeRange(day, id)}
              />
            ))}
          </div>

          <div className="w-full mt-6 self-start flex flex-col justify-center items-center gap-4">
            <div className="w-full flex flex-col gap-1 self-start">
              <h2 className="text-left self-start font-bold text-2xl">{t('availability:modalityAvailability.title')}</h2>
              <p className="self-start">{t('availability:modalityAvailability.description')}</p>
            </div>
            <SpecificDateAvailability
              onDatesChange={handleDatesChange}
              initialDayScheduleData={initialDayScheduleData}
            />
          </div>

          {/* Save Button */}
          <div className="w-full mt-8 flex justify-center">
            <button
              onClick={handleSave}
              disabled={isSaving || loading}
              className={cn(
                'px-8 py-3 rounded-lg font-medium text-white transition-all',
                {
                  'bg-violet-600 hover:bg-violet-700 focus:ring-2 focus:ring-violet-500 focus:ring-offset-2': !isSaving && !loading,
                  'bg-gray-400 cursor-not-allowed': isSaving || loading
                }
              )}
            >
              {isSaving ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white inline-block mr-2"></div>
                  {t('common:actions.saving')}
                </>
              ) : (
                t('common:buttons.saveAvailability')
              )}
            </button>
          </div>
        </>
      )}

      <div className="w-full mt-5">
        <Footer />
      </div>
    </div>
  )
}

export default Welcome
