import React, { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { ServiceFormData, RecordingFields as RecordingFieldsType } from '../../../types/serviceForm.types'
import { musicGenres } from '../../../data/serviceTemplates'

interface RecordingFieldsProps {
  service: ServiceFormData
  onUpdate: (updates: Partial<ServiceFormData>) => void
}

const RecordingFields: React.FC<RecordingFieldsProps> = ({ service, onUpdate }) => {
  const { t } = useTranslation('services')
  const [newEquipment, setNewEquipment] = useState('')
  
  const recordingData = service.recording || {
    studioLocation: '',
    equipment: [],
    hourlyRate: 0,
    trackingServices: false,
    mixingServices: false,
    masteringServices: false,
    genres: []
  }

  const updateRecordingData = (updates: Partial<RecordingFieldsType>) => {
    onUpdate({
      recording: { ...recordingData, ...updates }
    })
  }

  const handleGenreChange = (genre: string, checked: boolean) => {
    const currentGenres = recordingData.genres || []
    const newGenres = checked
      ? [...currentGenres, genre]
      : currentGenres.filter(g => g !== genre)
    updateRecordingData({ genres: newGenres })
  }

  const addEquipment = () => {
    if (newEquipment.trim()) {
      const currentEquipment = recordingData.equipment || []
      updateRecordingData({ equipment: [...currentEquipment, newEquipment.trim()] })
      setNewEquipment('')
    }
  }

  const removeEquipment = (index: number) => {
    const currentEquipment = recordingData.equipment || []
    updateRecordingData({ equipment: currentEquipment.filter((_, i) => i !== index) })
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      e.preventDefault()
      addEquipment()
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h4 className="text-lg font-medium text-gray-900 mb-4">{t('fields.recording.title')}</h4>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Studio Location */}
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {t('fields.recording.studioLocation')} *
            </label>
            <input
              type="text"
              value={recordingData.studioLocation}
              onChange={(e) => updateRecordingData({ studioLocation: e.target.value })}
              placeholder={t('fields.recording.studioLocationPlaceholder')}
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-violet-500 focus:border-violet-500"
            />
          </div>

          {/* Hourly Rate */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {t('fields.recording.hourlyRate')}
            </label>
            <input
              type="number"
              min="0"
              step="0.01"
              value={recordingData.hourlyRate}
              onChange={(e) => updateRecordingData({ hourlyRate: parseFloat(e.target.value) || 0 })}
              placeholder="0.00"
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-violet-500 focus:border-violet-500"
            />
          </div>
        </div>

        {/* Services Offered */}
        <div className="mt-6">
          <label className="block text-sm font-medium text-gray-700 mb-3">
            {t('fields.recording.servicesOffered')}
          </label>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div className="flex items-center">
              <input
                type="checkbox"
                id="trackingServices"
                checked={recordingData.trackingServices}
                onChange={(e) => updateRecordingData({ trackingServices: e.target.checked })}
                className="h-4 w-4 text-violet-600 focus:ring-violet-500 border-gray-300 rounded"
              />
              <label htmlFor="trackingServices" className="ml-2 block text-sm text-gray-900">
                {t('fields.recording.tracking')}
              </label>
            </div>
            <div className="flex items-center">
              <input
                type="checkbox"
                id="mixingServices"
                checked={recordingData.mixingServices}
                onChange={(e) => updateRecordingData({ mixingServices: e.target.checked })}
                className="h-4 w-4 text-violet-600 focus:ring-violet-500 border-gray-300 rounded"
              />
              <label htmlFor="mixingServices" className="ml-2 block text-sm text-gray-900">
                {t('fields.recording.mixing')}
              </label>
            </div>
            <div className="flex items-center">
              <input
                type="checkbox"
                id="masteringServices"
                checked={recordingData.masteringServices}
                onChange={(e) => updateRecordingData({ masteringServices: e.target.checked })}
                className="h-4 w-4 text-violet-600 focus:ring-violet-500 border-gray-300 rounded"
              />
              <label htmlFor="masteringServices" className="ml-2 block text-sm text-gray-900">
                {t('fields.recording.mastering')}
              </label>
            </div>
          </div>
        </div>

        {/* Equipment */}
        <div className="mt-6">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            {t('fields.recording.equipment')}
          </label>
          <div className="flex gap-2 mb-3">
            <input
              type="text"
              value={newEquipment}
              onChange={(e) => setNewEquipment(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder={t('fields.recording.equipmentPlaceholder')}
              className="flex-1 px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-violet-500 focus:border-violet-500"
            />
            <button
              type="button"
              onClick={addEquipment}
              className="px-4 py-2 bg-violet-600 text-white rounded-md hover:bg-violet-700 focus:ring-2 focus:ring-violet-500 focus:ring-offset-2"
            >
              {t('fields.recording.addButton')}
            </button>
          </div>
          {recordingData.equipment && recordingData.equipment.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {recordingData.equipment.map((item, index) => (
                <span
                  key={index}
                  className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-violet-100 text-violet-800"
                >
                  {item}
                  <button
                    type="button"
                    onClick={() => removeEquipment(index)}
                    className="ml-2 hover:text-violet-600"
                  >
                    ×
                  </button>
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Genres */}
        <div className="mt-6">
          <label className="block text-sm font-medium text-gray-700 mb-3">
            {t('fields.recording.genresSpecialized')}
          </label>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 max-h-60 overflow-y-auto">
            {musicGenres.map((genre) => (
              <div key={genre} className="flex items-center">
                <input
                  type="checkbox"
                  id={`genre-${genre}`}
                  checked={recordingData.genres?.includes(genre) || false}
                  onChange={(e) => handleGenreChange(genre, e.target.checked)}
                  className="h-4 w-4 text-violet-600 focus:ring-violet-500 border-gray-300 rounded"
                />
                <label htmlFor={`genre-${genre}`} className="ml-2 block text-sm text-gray-900">
                  {t(`fields.options.genres.${genre}`)}
                </label>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default RecordingFields
