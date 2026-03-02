import React from 'react'
import { useTranslation } from 'react-i18next'
import StarRating from '@/components/StarRating'
import { DefaultButton } from '@/components/Buttons'
import { FeedbackStepProps } from '../types'

const OverallRating: React.FC<FeedbackStepProps> = ({
  data,
  provider,
  onUpdate,
  onNext
}) => {
  const { t } = useTranslation('feedback')

  const handleRatingChange = (rating: number) => {
    onUpdate({ overall_rating: rating })
  }

  const canContinue = data.overall_rating > 0

  return (
    <div className="flex flex-col items-center animate-fadeIn w-full px-2 sm:px-0">
      {/* Provider Avatar & Info */}
      {/* <div className="relative mb-3 sm:mb-4">
        <img
          src={provider.cover_image}
          alt={provider.name}
          className="w-20 h-20 sm:w-24 sm:h-24 rounded-full border-4 border-white shadow-lg object-cover"
        />
        {provider.verified && (
          <span className="absolute bottom-0 right-0 bg-white rounded-full p-1 sm:p-1.5 shadow-md">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="sm:w-[18px] sm:h-[18px]">
              <path d="M9 12L11 14L15 10M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="#3B82F6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </span>
        )}
      </div> */}
      <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-purple-100 flex items-center justify-center mb-3 sm:mb-4">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="sm:w-6 sm:h-6">
          <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" stroke="#7C3AED" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>

      {/* Header */}
      <h2 className="text-lg sm:text-xl font-bold text-gray-900 mb-1 text-center px-2">
        {t('overall.title', { name: provider?.name || '' })}
      </h2>
      <p className="text-gray-500 text-xs sm:text-sm text-center mb-6 sm:mb-8 max-w-[280px] sm:max-w-xs px-2">
        {t('overall.subtitle')}
      </p>

      {/* Rating Question */}
      <div className="w-full max-w-sm mb-6 sm:mb-8 px-2">
        <label className="block text-gray-700 font-medium mb-2 text-center text-sm sm:text-base">
          {t('overall.question', { provider: provider?.name?.split(' ')[0] || '' })}
        </label>
        <p className="text-gray-400 text-xs text-center mb-3 sm:mb-4">
          {t('overall.helper')}
        </p>
        <div className="flex justify-center overflow-x-auto">
          <StarRating
            rating={data.overall_rating}
            onChange={handleRatingChange}
            size={40}
          />
        </div>
      </div>

      {/* Continue Button */}
      <DefaultButton
        className={`!bg-[#36DCDC] hover:!bg-[#2bc4c4] text-white !text-sm font-semibold py-3 rounded-full transition !px-6 sm:!px-8 w-full max-w-[280px] sm:max-w-none sm:w-auto ${!canContinue ? 'opacity-50 cursor-not-allowed' : ''
          }`}
        onClick={onNext}
        disabled={!canContinue}
      >
        {t('buttons.continue')}
      </DefaultButton>
    </div>
  )
}

export default OverallRating
