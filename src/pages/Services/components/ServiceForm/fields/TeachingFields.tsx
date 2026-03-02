import React from 'react'
import { useTranslation } from 'react-i18next'
import { ServiceFormData, TeachingFields as TeachingFieldsType } from '../../../types/serviceForm.types'
import { instruments, skillLevels, teachingModes } from '../../../data/serviceTemplates'

interface TeachingFieldsProps {
  service: ServiceFormData
  onUpdate: (updates: Partial<ServiceFormData>) => void
}

const TeachingFields: React.FC<TeachingFieldsProps> = ({ service, onUpdate }) => {
  const { t } = useTranslation('services')
  const teachingData = service.teaching || {
    instrument: '',
    skillLevel: [],
    mode: [],
    sessionDuration: 60,
    groupSize: 1,
    materialsIncluded: false,
    curriculum: ''
  }

  const updateTeachingData = (updates: Partial<TeachingFieldsType>) => {
    onUpdate({
      teaching: { ...teachingData, ...updates }
    })
  }

  const handleSkillLevelChange = (level: string, checked: boolean) => {
    const currentLevels = teachingData.skillLevel || []
    const newLevels = checked 
      ? [...currentLevels, level as any]
      : currentLevels.filter(l => l !== level)
    updateTeachingData({ skillLevel: newLevels })
  }

  const handleModeChange = (mode: string, checked: boolean) => {
    const currentModes = teachingData.mode || []
    const newModes = checked
      ? [...currentModes, mode as any]
      : currentModes.filter(m => m !== mode)
    updateTeachingData({ mode: newModes })
  }

  return (
    <div className="space-y-6">
      <div>
        <h4 className="text-lg font-medium text-gray-900 mb-4">{t('fields.teaching.title')}</h4>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Instrument */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {t('fields.teaching.instrument')} *
            </label>
            <select
              value={teachingData.instrument}
              onChange={(e) => updateTeachingData({ instrument: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-violet-500 focus:border-violet-500"
            >
              <option value="">{t('fields.teaching.selectInstrument')}</option>
              {instruments.map((instrument) => (
                <option key={instrument} value={instrument}>
                  {t(`fields.options.instruments.${instrument}`)}
                </option>
              ))}
            </select>
          </div>

          {/* Session Duration */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {t('fields.teaching.sessionDuration')}
            </label>
            <select
              value={teachingData.sessionDuration}
              onChange={(e) => updateTeachingData({ sessionDuration: parseInt(e.target.value) })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-violet-500 focus:border-violet-500"
            >
              <option value={30}>{t('fields.options.durations.30')}</option>
              <option value={45}>{t('fields.options.durations.45')}</option>
              <option value={60}>{t('fields.options.durations.60')}</option>
              <option value={90}>{t('fields.options.durations.90')}</option>
              <option value={120}>{t('fields.options.durations.120')}</option>
            </select>
          </div>

          {/* Group Size */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {t('fields.teaching.maxGroupSize')}
            </label>
            <input
              type="number"
              min="1"
              max="20"
              value={teachingData.groupSize}
              onChange={(e) => updateTeachingData({ groupSize: parseInt(e.target.value) || 1 })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-violet-500 focus:border-violet-500"
            />
          </div>

          {/* Materials Included */}
          <div className="flex items-center">
            <input
              type="checkbox"
              id="materialsIncluded"
              checked={teachingData.materialsIncluded}
              onChange={(e) => updateTeachingData({ materialsIncluded: e.target.checked })}
              className="h-4 w-4 text-violet-600 focus:ring-violet-500 border-gray-300 rounded"
            />
            <label htmlFor="materialsIncluded" className="ml-2 block text-sm text-gray-900">
              {t('fields.teaching.materialsIncluded')}
            </label>
          </div>
        </div>

        {/* Skill Levels */}
        <div className="mt-6">
          <label className="block text-sm font-medium text-gray-700 mb-3">
            {t('fields.teaching.skillLevelsTaught')} *
          </label>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {skillLevels.map((level) => (
              <div key={level.value} className="flex items-center">
                <input
                  type="checkbox"
                  id={`skill-${level.value}`}
                  checked={teachingData.skillLevel?.includes(level.value) || false}
                  onChange={(e) => handleSkillLevelChange(level.value, e.target.checked)}
                  className="h-4 w-4 text-violet-600 focus:ring-violet-500 border-gray-300 rounded"
                />
                <label htmlFor={`skill-${level.value}`} className="ml-2 block text-sm text-gray-900">
                  {t(`fields.options.skillLevels.${level.value}`)}
                </label>
              </div>
            ))}
          </div>
        </div>

        {/* Teaching Modes */}
        <div className="mt-6">
          <label className="block text-sm font-medium text-gray-700 mb-3">
            {t('fields.teaching.teachingModes')} *
          </label>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {teachingModes.map((mode) => (
              <div key={mode.value} className="flex items-center">
                <input
                  type="checkbox"
                  id={`mode-${mode.value}`}
                  checked={teachingData.mode?.includes(mode.value) || false}
                  onChange={(e) => handleModeChange(mode.value, e.target.checked)}
                  className="h-4 w-4 text-violet-600 focus:ring-violet-500 border-gray-300 rounded"
                />
                <label htmlFor={`mode-${mode.value}`} className="ml-2 block text-sm text-gray-900">
                  {t(`fields.options.teachingModes.${mode.value}`)}
                </label>
              </div>
            ))}
          </div>
        </div>

        {/* Curriculum */}
        <div className="mt-6">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            {t('fields.teaching.curriculum')}
          </label>
          <textarea
            value={teachingData.curriculum || ''}
            onChange={(e) => updateTeachingData({ curriculum: e.target.value })}
            placeholder={t('fields.teaching.curriculumPlaceholder')}
            rows={3}
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-violet-500 focus:border-violet-500"
          />
        </div>
      </div>
    </div>
  )
}

export default TeachingFields
