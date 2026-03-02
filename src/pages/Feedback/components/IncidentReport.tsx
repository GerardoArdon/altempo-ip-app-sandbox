import React from 'react'
import cn from 'classnames'
import { useTranslation } from 'react-i18next'
import { DefaultButton } from '@/components/Buttons'
import { FeedbackStepProps } from '../types'

const IncidentReport: React.FC<FeedbackStepProps> = ({
  data,
  onUpdate,
  onNext,
  onBack
}) => {
  const { t } = useTranslation('feedback')

  const handleIncidentToggle = (hasIncident: boolean) => {
    onUpdate({
      incident_reported: hasIncident,
      incident_description: hasIncident ? data.incident_description : ''
    })
  }

  const handleDescriptionChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    onUpdate({ incident_description: e.target.value })
  }

  // Can continue if: no incident, or incident with description
  const canContinue = !data.incident_reported || data.incident_description.trim().length > 0

  return (
    <div className="flex flex-col items-center animate-fadeIn w-full px-2 sm:px-0">
      {/* Header */}
      <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-amber-100 flex items-center justify-center mb-3 sm:mb-4">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="sm:w-6 sm:h-6">
          <path d="M10.29 3.86L1.82 18C1.64 18.3024 1.54 18.6453 1.53 18.9945C1.52 19.3437 1.6 19.6909 1.76 20.0016C1.92 20.3123 2.16 20.5766 2.45 20.7699C2.75 20.9632 3.09 21.0789 3.44 21.107H20.56C20.91 21.0789 21.25 20.9632 21.55 20.7699C21.84 20.5766 22.08 20.3123 22.24 20.0016C22.4 19.6909 22.48 19.3437 22.47 18.9945C22.46 18.6453 22.36 18.3024 22.18 18L13.71 3.86C13.55 3.56611 13.31 3.32312 13.02 3.15448C12.73 2.98585 12.4 2.89725 12.06 2.89725C11.72 2.89725 11.39 2.98585 11.1 3.15448C10.8 3.32312 10.57 3.56611 10.41 3.86H10.29Z" stroke="#D97706" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M12 9V13" stroke="#D97706" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M12 17H12.01" stroke="#D97706" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </div>

      <h2 className="text-lg sm:text-xl font-bold text-gray-900 mb-2 text-center">
        {t('incidents.title')}
      </h2>
      <p className="text-gray-500 text-xs sm:text-sm text-center mb-4 sm:mb-6 max-w-[280px] sm:max-w-xs">
        {t('incidents.subtitle')}
      </p>

      {/* Incident Toggle */}
      <div className="w-full max-w-md mb-4 sm:mb-6">
        <label className="block text-gray-700 font-medium mb-3 sm:mb-4 text-center text-sm sm:text-base">
          {t('incidents.question')}
        </label>
        <div className="flex gap-2 sm:gap-3 justify-center mb-4">
          <button
            type="button"
            onClick={() => handleIncidentToggle(true)}
            className={cn(
              'flex items-center gap-1.5 sm:gap-2 px-4 sm:px-6 py-2.5 sm:py-3 rounded-xl border-2 transition-all duration-200',
              {
                'border-amber-500 bg-amber-50 text-amber-700': data.incident_reported,
                'border-gray-200 bg-white text-gray-600 hover:border-gray-300': !data.incident_reported
              }
            )}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="sm:w-5 sm:h-5">
              <rect x="3" y="3" width="18" height="18" rx="2" stroke="currentColor" strokeWidth="2"/>
              {data.incident_reported && (
                <path d="M7 12L10 15L17 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              )}
            </svg>
            <span className="font-medium text-sm sm:text-base">{t('common:common.yes')}</span>
          </button>
          <button
            type="button"
            onClick={() => handleIncidentToggle(false)}
            className={cn(
              'flex items-center gap-1.5 sm:gap-2 px-4 sm:px-6 py-2.5 sm:py-3 rounded-xl border-2 transition-all duration-200',
              {
                'border-green-500 bg-green-50 text-green-700': !data.incident_reported,
                'border-gray-200 bg-white text-gray-600 hover:border-gray-300': data.incident_reported
              }
            )}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="sm:w-5 sm:h-5">
              <rect x="3" y="3" width="18" height="18" rx="2" stroke="currentColor" strokeWidth="2"/>
              {!data.incident_reported && (
                <path d="M7 12L10 15L17 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              )}
            </svg>
            <span className="font-medium text-sm sm:text-base">{t('common:common.no')}</span>
          </button>
        </div>

        {/* Incident Description (conditional) */}
        {data.incident_reported && (
          <div className="animate-fadeIn">
            <label className="block text-gray-700 font-medium mb-2 text-sm sm:text-base">
              {t('incidents.describe_label')}
            </label>
            <textarea
              className="w-full border border-gray-200 rounded-xl p-3 sm:p-4 resize-none focus:outline-none focus:ring-2 focus:ring-amber-300 focus:border-amber-400 text-gray-900 min-h-[90px] sm:min-h-[100px] transition text-sm sm:text-base"
              placeholder={t('incidents.describe_placeholder')}
              value={data.incident_description}
              onChange={handleDescriptionChange}
              maxLength={500}
            />
            <span className="text-[10px] sm:text-xs text-gray-400 block text-right mt-1">
              {data.incident_description.length}/500
            </span>
          </div>
        )}
      </div>

      {/* Navigation Buttons */}
      <div className="flex gap-2 sm:gap-3 w-full max-w-md">
        {onBack && (
          <DefaultButton
            className="!bg-gray-100 hover:!bg-gray-200 !text-gray-700 !text-sm font-semibold py-3 rounded-full transition flex-1"
            onClick={onBack}
          >
            {t('buttons.back')}
          </DefaultButton>
        )}
        <DefaultButton
          className={`!bg-[#36DCDC] hover:!bg-[#2bc4c4] text-white !text-sm font-semibold py-3 rounded-full transition flex-1 ${
            !canContinue ? 'opacity-50 cursor-not-allowed' : ''
          }`}
          onClick={onNext}
          disabled={!canContinue}
        >
          {t('buttons.continue')}
        </DefaultButton>
      </div>
    </div>
  )
}

export default IncidentReport
