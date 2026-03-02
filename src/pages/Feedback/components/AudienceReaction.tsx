import React from 'react'
import cn from 'classnames'
import { useTranslation } from 'react-i18next'
import { DefaultButton } from '@/components/Buttons'
import { FeedbackStepProps, AudienceReaction as AudienceReactionType } from '../types'

const reactionOptions: { value: AudienceReactionType; emoji: string }[] = [
  { value: 'excellent', emoji: '😍' },
  { value: 'good', emoji: '🙂' },
  { value: 'neutral', emoji: '😐' },
  { value: 'bad', emoji: '😕' }
]

const AudienceReaction: React.FC<FeedbackStepProps> = ({
  data,
  onUpdate,
  onNext,
  onBack
}) => {
  const { t } = useTranslation('feedback')

  const handleSelect = (reaction: AudienceReactionType) => {
    onUpdate({ audience_reaction: reaction })
  }

  const reactionLabels: Record<Exclude<AudienceReactionType, null>, string> = {
    excellent: t('audience.reactions.excellent'),
    good: t('audience.reactions.good'),
    neutral: t('audience.reactions.neutral'),
    bad: t('audience.reactions.bad')
  }

  return (
    <div className="flex flex-col items-center animate-fadeIn w-full px-2 sm:px-0">
      {/* Header */}
      <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-purple-100 flex items-center justify-center mb-3 sm:mb-4">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="sm:w-6 sm:h-6">
          <path d="M17 21V19C17 17.9391 16.5786 16.9217 15.8284 16.1716C15.0783 15.4214 14.0609 15 13 15H5C3.93913 15 2.92172 15.4214 2.17157 16.1716C1.42143 16.9217 1 17.9391 1 19V21" stroke="#7C3AED" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M9 11C11.2091 11 13 9.20914 13 7C13 4.79086 11.2091 3 9 3C6.79086 3 5 4.79086 5 7C5 9.20914 6.79086 11 9 11Z" stroke="#7C3AED" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M23 21V19C22.9993 18.1137 22.7044 17.2528 22.1614 16.5523C21.6184 15.8519 20.8581 15.3516 20 15.13" stroke="#7C3AED" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M16 3.13C16.8604 3.35031 17.623 3.85071 18.1676 4.55232C18.7122 5.25392 19.0078 6.11683 19.0078 7.005C19.0078 7.89318 18.7122 8.75608 18.1676 9.45769C17.623 10.1593 16.8604 10.6597 16 10.88" stroke="#7C3AED" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </div>

      <h2 className="text-lg sm:text-xl font-bold text-gray-900 mb-2 text-center">
        {t('audience.title')}
      </h2>
      <p className="text-gray-500 text-xs sm:text-sm text-center mb-6 sm:mb-8 max-w-[280px] sm:max-w-xs">
        {t('audience.subtitle')}
      </p>

      {/* Reaction Options */}
      <div className="w-full max-w-md mb-6 sm:mb-8">
        <label className="block text-gray-700 font-medium mb-3 sm:mb-4 text-center text-sm sm:text-base">
          {t('audience.question')}
        </label>
        <div className="grid grid-cols-2 gap-2 sm:gap-3">
          {reactionOptions.map(({ value, emoji }) => (
            <button
              key={value}
              type="button"
              onClick={() => handleSelect(value)}
              className={cn(
                'flex flex-col items-center gap-1.5 sm:gap-2 p-3 sm:p-4 rounded-xl border-2 transition-all duration-200',
                {
                  'border-purple-500 bg-purple-50': data.audience_reaction === value,
                  'border-gray-200 bg-white hover:border-gray-300 hover:bg-gray-50': data.audience_reaction !== value
                }
              )}
            >
              <span className="text-3xl sm:text-4xl">{emoji}</span>
              <span
                className={cn('text-xs sm:text-sm font-medium', {
                  'text-purple-700': data.audience_reaction === value,
                  'text-gray-600': data.audience_reaction !== value
                })}
              >
                {value && reactionLabels[value]}
              </span>
            </button>
          ))}
        </div>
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
          className="!bg-[#36DCDC] hover:!bg-[#2bc4c4] text-white !text-sm font-semibold py-3 rounded-full transition flex-1"
          onClick={onNext}
        >
          {data.audience_reaction ? t('buttons.continue') : t('buttons.skip')}
        </DefaultButton>
      </div>
    </div>
  )
}

export default AudienceReaction
