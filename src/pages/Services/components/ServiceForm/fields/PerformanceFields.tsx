import React from 'react'
import { useTranslation } from 'react-i18next'
import { ServiceFormData, PerformanceFields as PerformanceFieldsType } from '../../../types/serviceForm.types'
import { musicGenres } from '../../../data/serviceTemplates'

interface PerformanceFieldsProps {
  service: ServiceFormData
  onUpdate: (updates: Partial<ServiceFormData>) => void
}

const PerformanceFields: React.FC<PerformanceFieldsProps> = ({ service, onUpdate }) => {
  const { t } = useTranslation('services')
  const performanceData = service.performance || {
    genres: [],
    duration: 120,
    stageRequirements: '',
    soundSystemRequired: false,
    lightingRequired: false,
    bandSize: 1,
    travelDistance: 50
  }

  const updatePerformanceData = (updates: Partial<PerformanceFieldsType>) => {
    onUpdate({
      performance: { ...performanceData, ...updates }
    })
  }

  const handleGenreChange = (genre: string, checked: boolean) => {
    const currentGenres = performanceData.genres || []
    const newGenres = checked
      ? [...currentGenres, genre]
      : currentGenres.filter(g => g !== genre)
    updatePerformanceData({ genres: newGenres })
  }

  return (
    <div className="space-y-6">
      <div>
        <h4 className="text-lg font-medium text-gray-900 mb-4">{t('fields.performance.title')}</h4>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Duration */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {t('fields.performance.duration')} *
            </label>
            <select
              value={performanceData.duration}
              onChange={(e) => updatePerformanceData({ duration: parseInt(e.target.value) })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-violet-500 focus:border-violet-500"
            >
              <option value={30}>{t('fields.options.durations.30')}</option>
              <option value={45}>{t('fields.options.durations.45')}</option>
              <option value={60}>{t('fields.options.durations.60')}</option>
              <option value={90}>{t('fields.options.durations.90')}</option>
              <option value={120}>{t('fields.options.durations.120')}</option>
              <option value={180}>{t('fields.options.durations.180')}</option>
              <option value={240}>{t('fields.options.durations.240')}</option>
              <option value={300}>{t('fields.options.durations.300')}</option>
            </select>
          </div>

          {/* Band Size */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {t('fields.performance.numberOfPerformers')}
            </label>
            <input
              type="number"
              min="1"
              max="20"
              value={performanceData.bandSize}
              onChange={(e) => updatePerformanceData({ bandSize: parseInt(e.target.value) || 1 })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-violet-500 focus:border-violet-500"
            />
          </div>

          {/* Travel Distance */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {t('fields.performance.maxTravelDistance')}
            </label>
            <input
              type="number"
              min="0"
              value={performanceData.travelDistance}
              onChange={(e) => updatePerformanceData({ travelDistance: parseInt(e.target.value) || 0 })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-violet-500 focus:border-violet-500"
            />
          </div>
        </div>

        {/* Requirements */}
        <div className="mt-6">
          <label className="block text-sm font-medium text-gray-700 mb-3">
            {t('fields.performance.technicalRequirements')}
          </label>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div className="flex items-center">
              <input
                type="checkbox"
                id="soundSystemRequired"
                checked={performanceData.soundSystemRequired}
                onChange={(e) => updatePerformanceData({ soundSystemRequired: e.target.checked })}
                className="h-4 w-4 text-violet-600 focus:ring-violet-500 border-gray-300 rounded"
              />
              <label htmlFor="soundSystemRequired" className="ml-2 block text-sm text-gray-900">
                {t('fields.performance.soundSystemRequired')}
              </label>
            </div>
            <div className="flex items-center">
              <input
                type="checkbox"
                id="lightingRequired"
                checked={performanceData.lightingRequired}
                onChange={(e) => updatePerformanceData({ lightingRequired: e.target.checked })}
                className="h-4 w-4 text-violet-600 focus:ring-violet-500 border-gray-300 rounded"
              />
              <label htmlFor="lightingRequired" className="ml-2 block text-sm text-gray-900">
                {t('fields.performance.lightingRequired')}
              </label>
            </div>
          </div>
        </div>

        {/* Stage Requirements */}
        <div className="mt-6">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            {t('fields.performance.stageRequirements')}
          </label>
          <textarea
            value={performanceData.stageRequirements}
            onChange={(e) => updatePerformanceData({ stageRequirements: e.target.value })}
            placeholder={t('fields.performance.stageRequirementsPlaceholder')}
            rows={3}
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-violet-500 focus:border-violet-500"
          />
        </div>

        {/* Genres */}
        <div className="mt-6">
          <label className="block text-sm font-medium text-gray-700 mb-3">
            {t('fields.performance.performanceGenres')} *
          </label>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 max-h-60 overflow-y-auto">
            {musicGenres.map((genre) => (
              <div key={genre} className="flex items-center">
                <input
                  type="checkbox"
                  id={`perf-genre-${genre}`}
                  checked={performanceData.genres?.includes(genre) || false}
                  onChange={(e) => handleGenreChange(genre, e.target.checked)}
                  className="h-4 w-4 text-violet-600 focus:ring-violet-500 border-gray-300 rounded"
                />
                <label htmlFor={`perf-genre-${genre}`} className="ml-2 block text-sm text-gray-900">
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

export default PerformanceFields
