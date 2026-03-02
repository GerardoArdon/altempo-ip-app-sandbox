import React from 'react'
import cn from 'classnames'
import { useTranslation } from 'react-i18next'
import { DefaultButton } from '@/components/Buttons'
import { FeedbackStepProps, WouldRehire } from '../types'

const rehireOptions: { value: WouldRehire; color: string; bgColor: string; borderColor: string }[] = [
  { value: 'yes', color: 'text-green-700', bgColor: 'bg-green-50', borderColor: 'border-green-500' },
  { value: 'maybe', color: 'text-amber-700', bgColor: 'bg-amber-50', borderColor: 'border-amber-500' },
  { value: 'no', color: 'text-red-700', bgColor: 'bg-red-50', borderColor: 'border-red-500' }
]

const FutureRecommendation: React.FC<FeedbackStepProps> = ({
  data,
  provider,
  onUpdate,
  onNext,
  onBack,
  isLastStep,
  isSubmitting = false
}) => {
  const { t } = useTranslation('feedback')

  const handleSelect = (value: WouldRehire) => {
    onUpdate({ would_rehire: value })
  }

  const rehireLabels: Record<Exclude<WouldRehire, null>, string> = {
    yes: t('recommendation.options.yes'),
    maybe: t('recommendation.options.maybe'),
    no: t('recommendation.options.no')
  }

  const getIcon = (value: WouldRehire) => {
    switch (value) {
      case 'yes':
        return (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M14 9V5C14 4.46957 13.7893 3.96086 13.4142 3.58579C13.0391 3.21071 12.5304 3 12 3L7 10V21H17.28C17.7623 21.0055 18.2304 20.8364 18.5979 20.524C18.9654 20.2116 19.2077 19.7769 19.28 19.3L20.66 10.3C20.7035 10.0134 20.6842 9.72068 20.6033 9.44225C20.5225 9.16382 20.3821 8.90629 20.1919 8.68751C20.0016 8.46873 19.7661 8.29393 19.5016 8.17522C19.2371 8.0565 18.9499 7.99672 18.66 8H14Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M7 21H4C3.46957 21 2.96086 20.7893 2.58579 20.4142C2.21071 20.0391 2 19.5304 2 19V12C2 11.4696 2.21071 10.9609 2.58579 10.5858C2.96086 10.2107 3.46957 10 4 10H7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        )
      case 'maybe':
        return (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2"/>
            <path d="M9 9C9 7.89543 9.89543 7 11 7H13C14.1046 7 15 7.89543 15 9C15 10.1046 14.1046 11 13 11H11C9.89543 11 9 11.8954 9 13V14" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
            <circle cx="12" cy="17" r="1" fill="currentColor"/>
          </svg>
        )
      case 'no':
        return (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M10 15V19C10 19.5304 10.2107 20.0391 10.5858 20.4142C10.9609 20.7893 11.4696 21 12 21L17 14V3H6.72C6.23781 2.99454 5.76965 3.16359 5.40212 3.47599C5.03459 3.78839 4.79234 4.22309 4.72 4.7L3.34 13.7C3.29649 13.9866 3.31583 14.2793 3.39666 14.5578C3.4775 14.8362 3.61794 15.0937 3.80817 15.3125C3.9984 15.5313 4.23392 15.7061 4.49843 15.8248C4.76294 15.9435 5.05009 16.0033 5.34 16H10Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M17 3H20C20.5304 3 21.0391 3.21071 21.4142 3.58579C21.7893 3.96086 22 4.46957 22 5V12C22 12.5304 21.7893 13.0391 21.4142 13.4142C21.0391 13.7893 20.5304 14 20 14H17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        )
      default:
        return null
    }
  }

  const canContinue = data.would_rehire !== null

  return (
    <div className="flex flex-col items-center animate-fadeIn w-full px-2 sm:px-0">
      {/* Header */}
      <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-purple-100 flex items-center justify-center mb-3 sm:mb-4">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="sm:w-6 sm:h-6">
          <path d="M14 9V5C14 4.46957 13.7893 3.96086 13.4142 3.58579C13.0391 3.21071 12.5304 3 12 3L7 10V21H17.28C17.7623 21.0055 18.2304 20.8364 18.5979 20.524C18.9654 20.2116 19.2077 19.7769 19.28 19.3L20.66 10.3C20.7035 10.0134 20.6842 9.72068 20.6033 9.44225C20.5225 9.16382 20.3821 8.90629 20.1919 8.68751C20.0016 8.46873 19.7661 8.29393 19.5016 8.17522C19.2371 8.0565 18.9499 7.99672 18.66 8H14Z" stroke="#7C3AED" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M7 21H4C3.46957 21 2.96086 20.7893 2.58579 20.4142C2.21071 20.0391 2 19.5304 2 19V12C2 11.4696 2.21071 10.9609 2.58579 10.5858C2.96086 10.2107 3.46957 10 4 10H7" stroke="#7C3AED" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </div>

      <h2 className="text-lg sm:text-xl font-bold text-gray-900 mb-2 text-center">
        {t('recommendation.title')}
      </h2>
      <p className="text-gray-500 text-xs sm:text-sm text-center mb-6 sm:mb-8 max-w-[280px] sm:max-w-xs">
        {t('recommendation.subtitle')}
      </p>

      {/* Recommendation Options */}
      <div className="w-full max-w-md mb-6 sm:mb-8">
        <label className="block text-gray-700 font-medium mb-3 sm:mb-4 text-center text-sm sm:text-base">
          {t('recommendation.question', { provider: provider?.name?.split(' ')[0] || '' })}
        </label>
        <div className="flex flex-col gap-2 sm:gap-3">
          {rehireOptions.map(({ value, color, bgColor, borderColor }) => (
            <button
              key={value}
              type="button"
              onClick={() => handleSelect(value)}
              className={cn(
                'flex items-center gap-2 sm:gap-3 p-3 sm:p-4 rounded-xl border-2 transition-all duration-200',
                {
                  [borderColor]: data.would_rehire === value,
                  [bgColor]: data.would_rehire === value,
                  [color]: data.would_rehire === value,
                  'border-gray-200 bg-white text-gray-600 hover:border-gray-300 hover:bg-gray-50': data.would_rehire !== value
                }
              )}
            >
              <div className={cn(
                'w-5 h-5 sm:w-6 sm:h-6 rounded-full border-2 flex items-center justify-center shrink-0',
                {
                  [borderColor]: data.would_rehire === value,
                  'border-gray-300': data.would_rehire !== value
                }
              )}>
                {data.would_rehire === value && (
                  <div className={cn('w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full', {
                    'bg-green-500': value === 'yes',
                    'bg-amber-500': value === 'maybe',
                    'bg-red-500': value === 'no'
                  })} />
                )}
              </div>
              <span className="[&>svg]:w-5 [&>svg]:h-5 sm:[&>svg]:w-6 sm:[&>svg]:h-6">{getIcon(value)}</span>
              <span className="font-medium text-sm sm:text-base">
                {value && rehireLabels[value]}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Navigation Buttons */}
      <div className="flex gap-2 sm:gap-3 w-full max-w-md mb-4">
        {onBack && (
          <DefaultButton
            className="!bg-gray-100 hover:!bg-gray-200 !text-gray-700 !text-sm font-semibold py-3 rounded-full transition flex-1"
            onClick={onBack}
            disabled={isSubmitting}
          >
            {t('buttons.back')}
          </DefaultButton>
        )}
        <DefaultButton
          className={`!bg-[#36DCDC] hover:!bg-[#2bc4c4] text-white !text-sm font-semibold py-3 rounded-full transition flex-1 ${
            !canContinue || isSubmitting ? 'opacity-50 cursor-not-allowed' : ''
          }`}
          onClick={onNext}
          disabled={!canContinue || isSubmitting}
        >
          {isSubmitting ? (
            <span className="flex items-center justify-center gap-2">
              <svg className="animate-spin h-4 w-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              {t('buttons.sending')}
            </span>
          ) : (
            isLastStep ? t('buttons.finish') : t('buttons.continue')
          )}
        </DefaultButton>
      </div>

      {/* Helper text */}
      <p className="text-[10px] sm:text-xs text-gray-400 text-center max-w-[280px] sm:max-w-xs">
        {t('recommendation.helper')}
      </p>
    </div>
  )
}

export default FutureRecommendation
