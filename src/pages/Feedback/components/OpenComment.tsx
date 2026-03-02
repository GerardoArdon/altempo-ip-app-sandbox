import React from 'react'
import { useTranslation } from 'react-i18next'
import { DefaultButton } from '@/components/Buttons'
import { FeedbackStepProps } from '../types'

const OpenComment: React.FC<FeedbackStepProps> = ({
  data,
  onUpdate,
  onNext,
  onBack
}) => {
  const { t } = useTranslation('feedback')

  const handleCommentChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    onUpdate({ comment: e.target.value })
  }

  return (
    <div className="flex flex-col items-center animate-fadeIn w-full px-2 sm:px-0">
      {/* Header */}
      <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-purple-100 flex items-center justify-center mb-3 sm:mb-4">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="sm:w-6 sm:h-6">
          <path d="M21 15C21 15.5304 20.7893 16.0391 20.4142 16.4142C20.0391 16.7893 19.5304 17 19 17H7L3 21V5C3 4.46957 3.21071 3.96086 3.58579 3.58579C3.96086 3.21071 4.46957 3 5 3H19C19.5304 3 20.0391 3.21071 20.4142 3.58579C20.7893 3.96086 21 4.46957 21 5V15Z" stroke="#7C3AED" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </div>

      <h2 className="text-lg sm:text-xl font-bold text-gray-900 mb-2 text-center">
        {t('comment.title')}
      </h2>
      <p className="text-gray-500 text-xs sm:text-sm text-center mb-4 sm:mb-6 max-w-[280px] sm:max-w-xs">
        {t('comment.subtitle')}
      </p>

      {/* Textarea */}
      <div className="w-full max-w-md mb-4 sm:mb-6">
        <label className="block text-gray-700 font-medium mb-2 text-sm sm:text-base">
          {t('comment.label')}
        </label>
        <textarea
          className="w-full border border-gray-200 rounded-xl p-3 sm:p-4 mb-2 resize-none focus:outline-none focus:ring-2 focus:ring-purple-300 focus:border-purple-400 text-gray-900 min-h-[120px] sm:min-h-[140px] transition text-sm sm:text-base"
          placeholder={t('comment.placeholder')}
          value={data.comment}
          onChange={handleCommentChange}
          maxLength={500}
        />
        <div className="flex justify-between items-center">
          <span className="text-[10px] sm:text-xs text-gray-400">
            {t('comment.hint')}
          </span>
          <span className="text-[10px] sm:text-xs text-gray-400">
            {data.comment.length}/500
          </span>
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
          {data.comment.trim() ? t('buttons.continue') : t('buttons.skip')}
        </DefaultButton>
      </div>
    </div>
  )
}

export default OpenComment
