import React, { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Select, MultiSelect } from '@/components/Inputs'
import { SelectOption } from '@/types'
import { useInstrumentSets } from '@/pages/Services/hooks'

interface InstrumentSelectorProps {
  categoryId: string
  serviceItemId: string
  subServiceId: string
  selectedInstruments: string[]
  selectedInstrumentSet?: number
  onInstrumentsChange: (instruments: string[]) => void
  onInstrumentSetChange: (setId: number | undefined) => void
  error?: string
  className?: string
}

// Categories that require instruments
const INSTRUMENT_REQUIRED_CATEGORIES = [
  'learning', // Learning category includes instrument teaching
  'eventsAmbience', // Events & ambience for live performances
  'recordingProduction' // Some recording services might need instruments
]

// Service items that specifically need instruments
const INSTRUMENT_REQUIRED_SERVICE_ITEMS = [
  'desarrollo-aprendizaje-instrumentos-canto', // Instruments and singing
  'musica-en-vivo', // Live music
  'ambientacion-musical' // Musical ambience
]

const InstrumentSelector: React.FC<InstrumentSelectorProps> = ({
  categoryId,
  serviceItemId,
  // subServiceId, // Reserved for future sub-service specific instrument filtering
  selectedInstruments,
  selectedInstrumentSet,
  onInstrumentsChange,
  onInstrumentSetChange,
  error,
  className = ''
}) => {
  const { t } = useTranslation('services')
  const {
    instrumentSets,
    isLoading,
    error: instrumentError,
    getAvailableInstruments,
    getAllAvailableInstruments
  } = useInstrumentSets();

  const [instrumentSelectionMode, setInstrumentSelectionMode] = useState<'set' | 'individual'>('individual')

  // Check if this service requires instruments
  const requiresInstruments = INSTRUMENT_REQUIRED_CATEGORIES.includes(categoryId) || 
                             INSTRUMENT_REQUIRED_SERVICE_ITEMS.includes(serviceItemId)

  // Don't render if instruments are not required for this service
  if (!requiresInstruments) {
    return null
  }

  // Don't render if still loading or no instrument sets available
  if (isLoading) {
    return (
      <div className={`space-y-4 ${className}`}>
        <div className="animate-pulse">
          <div className="h-4 bg-gray-200 rounded mb-2"></div>
          <div className="h-10 bg-gray-200 rounded"></div>
        </div>
      </div>
    )
  }

  if (instrumentSets.length === 0) {
    return (
      <div className={`space-y-4 ${className}`}>
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
          <div className="flex items-start">
            <div className="flex-shrink-0">
              <svg className="h-5 w-5 text-yellow-400" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
            </div>
            <div className="ml-3">
              <h3 className="text-sm font-medium text-yellow-800">
                {t('formV2.instruments.noInstrumentsInInventory')}
              </h3>
              <div className="mt-2 text-sm text-yellow-700">
                <p>
                  {t('formV2.instruments.addInstrumentsMessage')}
                  <a href="/instruments" className="font-medium underline hover:text-yellow-600 ml-1">
                    {t('formV2.instruments.goToInventory')}
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  const instrumentSetOptions: SelectOption[] = instrumentSets.map((set) => ({
    value: set.id,
    label: `${set.instrument_set_name} (${set.instruments.length} ${t('formV2.instruments.instruments')})`
  }))

  const allInstrumentOptions = getAllAvailableInstruments()
  const selectedSetInstruments = selectedInstrumentSet ? 
    getAvailableInstruments(selectedInstrumentSet) : []

  const handleModeChange = (mode: 'set' | 'individual') => {
    setInstrumentSelectionMode(mode)
    
    if (mode === 'set') {
      // Clear individual instrument selection
      onInstrumentsChange([])
    } else {
      // Clear instrument set selection
      onInstrumentSetChange(undefined)
    }
  }

  const selectedInstrumentOptions = selectedInstruments.map(value => {
    const option = allInstrumentOptions.find((opt: any) => opt.value === value)
    return option || { value, label: value }
  })

  const selectedSetOption = selectedInstrumentSet ? 
    instrumentSetOptions.find(opt => opt.value === selectedInstrumentSet) : undefined

  return (
    <div className={`space-y-4 ${className}`}>
      {/* Instrument Selection Mode */}
      <div className="space-y-3">
        <label className="block text-sm font-medium text-gray-700">
          {t('formV2.instruments.instrumentSelection')} *
        </label>
        
        <div className="flex flex-row gap-8">
          <label className="inline-flex items-center">
            <input
              type="radio"
              name="instrumentMode"
              value="individual"
              checked={instrumentSelectionMode === 'individual'}
              onChange={() => handleModeChange('individual')}
              className="form-radio h-4 w-4 text-violet-600"
            />
            <span className="ml-2 text-sm text-gray-700">{t('formV2.instruments.selectIndividual')}</span>
          </label>
          
          <label className="inline-flex items-center">
            <input
              type="radio"
              name="instrumentMode"
              value="set"
              checked={instrumentSelectionMode === 'set'}
              onChange={() => handleModeChange('set')}
              className="form-radio h-4 w-4 text-violet-600"
            />
            <span className="ml-2 text-sm text-gray-700">{t('formV2.instruments.useCompleteSet')}</span>
          </label>
        </div>
      </div>

      {/* Individual Instrument Selection */}
      {instrumentSelectionMode === 'individual' && (
        <MultiSelect
          label={t('formV2.instruments.availableInstruments')}
          options={allInstrumentOptions}
          selectedValues={selectedInstrumentOptions}
          onSelectChange={(selected) => {
            onInstrumentsChange(selected.map(opt => opt.value as string))
          }}
          error={error}
          helperText={t('formV2.instruments.selectInstrumentsHelper')}
          optional={false}
        />
      )}

      {/* Instrument Set Selection */}
      {instrumentSelectionMode === 'set' && (
        <div className="space-y-4">
          <Select
            label={t('formV2.instruments.instrumentSet')}
            options={instrumentSetOptions}
            selectedValue={selectedSetOption}
            onSelectChange={(option) => {
              onInstrumentSetChange(option?.value as number)
            }}
            error={error}
            helperText={t('formV2.instruments.selectSetHelper')}
            optional={false}
          />

          {/* Show instruments in selected set */}
          {selectedInstrumentSet && selectedSetInstruments.length > 0 && (
            <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
              <h4 className="text-sm font-medium text-gray-700 mb-2">
                {t('formV2.instruments.instrumentsInSet')}
              </h4>
              <div className="space-y-1">
                {selectedSetInstruments.map((instrument: any, index: number) => (
                  <div key={index} className="text-sm text-gray-600">
                    • {instrument.label}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {instrumentError && (
        <div className="text-sm text-red-600">
          {t('formV2.instruments.errorLoading')} {instrumentError}
        </div>
      )}
    </div>
  )
}

export default InstrumentSelector
