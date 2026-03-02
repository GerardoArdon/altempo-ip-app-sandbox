import React from 'react'
import { useTranslation } from 'react-i18next'
import { DefaultButton } from '@/components/Buttons'
import { FeedbackStepProps, OperationalScores } from '../types'

const ThumbUpIcon = ({ active }: { active?: boolean }) => (
  <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M2.33203 14.5833C2.33203 13.2946 3.3767 12.25 4.66536 12.25C6.59836 12.25 8.16536 13.817 8.16536 15.75V20.4167C8.16536 22.3497 6.59836 23.9167 4.66536 23.9167C3.3767 23.9167 2.33203 22.872 2.33203 21.5833V14.5833Z" stroke={active ? "#22C55E" : "#6C6C7D"} strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" fill={active ? "#DCFCE7" : "none"} />
    <path d="M18.0598 9.10796L17.7491 10.1114C17.4945 10.9336 17.3673 11.3447 17.4651 11.6694C17.5444 11.932 17.7182 12.1585 17.9551 12.3075C18.248 12.4916 18.691 12.4916 19.5769 12.4916H20.0483C23.0467 12.4916 24.5459 12.4916 25.254 13.3792C25.3349 13.4806 25.4069 13.5885 25.4692 13.7016C26.0139 14.6914 25.3946 16.0249 24.156 18.6919C23.0193 21.1394 22.4509 22.3631 21.3956 23.0834C21.2936 23.153 21.1886 23.2188 21.081 23.2804C19.97 23.9173 18.5935 23.9173 15.8404 23.9173H15.2433C11.908 23.9173 10.2403 23.9173 9.20413 22.9134C8.16797 21.9094 8.16797 20.2935 8.16797 17.0619V15.926C8.16797 14.2277 8.16797 13.3786 8.46937 12.6014C8.77076 11.8241 9.34788 11.1851 10.5021 9.90696L15.2754 4.62131C15.3951 4.48875 15.455 4.42246 15.5078 4.37653C16.0004 3.94781 16.7607 3.99607 17.1914 4.48339C17.2376 4.5356 17.288 4.60888 17.3888 4.75545C17.5466 4.98471 17.6254 5.09935 17.6943 5.21291C18.3096 6.22964 18.4958 7.43741 18.2139 8.58399C18.1824 8.71206 18.1416 8.8441 18.0598 9.10796Z" stroke={active ? "#22C55E" : "#6C6C7D"} strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" fill={active ? "#DCFCE7" : "none"} />
  </svg>
)

const ThumbDownIcon = ({ active }: { active?: boolean }) => (
  <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M2.33203 13.4173C2.33203 14.706 3.3767 15.7507 4.66536 15.7507C6.59836 15.7507 8.16536 14.1837 8.16536 12.2507V7.58398C8.16536 5.65099 6.59836 4.08398 4.66536 4.08398C3.3767 4.08398 2.33203 5.12865 2.33203 6.41732V13.4173Z" stroke={active ? "#EF4444" : "#6C6C7D"} strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" fill={active ? "#FEE2E2" : "none"} />
    <path d="M18.0598 18.8933L17.7491 17.89C17.4945 17.0677 17.3673 16.6566 17.4651 16.3319C17.5444 16.0693 17.7182 15.8428 17.9551 15.6938C18.248 15.5097 18.691 15.5097 19.5769 15.5097H20.0483C23.0467 15.5097 24.5459 15.5097 25.254 14.6221C25.3349 14.5208 25.4069 14.4128 25.4692 14.2997C26.0139 13.3099 25.3946 11.9764 24.156 9.30937C23.0193 6.86195 22.4509 5.63824 21.3956 4.91798C21.2936 4.84824 21.1886 4.78247 21.081 4.72082C19.97 4.08398 18.5935 4.08398 15.8404 4.08398H15.2433C11.908 4.08398 10.2403 4.08398 9.20413 5.08794C8.16797 6.09189 8.16797 7.70773 8.16797 10.9394V12.0753C8.16797 13.7736 8.16797 14.6227 8.46937 15.4C8.77076 16.1772 9.34788 16.8163 10.5021 18.0944L15.2754 23.38C15.3951 23.5126 15.455 23.5789 15.5078 23.6248C16.0004 24.0535 16.7607 24.0053 17.1914 23.518C17.2376 23.4657 17.288 23.3924 17.3888 23.2459C17.5466 23.0167 17.6254 22.902 17.6943 22.7883C18.3096 21.7717 18.4958 20.5639 18.2139 19.4174C18.1824 19.2893 18.1416 19.1572 18.0598 18.8933Z" stroke={active ? "#EF4444" : "#6C6C7D"} strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" fill={active ? "#FEE2E2" : "none"} />
  </svg>
)

type OperationalKey = keyof OperationalScores

const operationalItems: OperationalKey[] = [
  'service_as_agreed',
  'on_time',
  'musical_quality',
  'professional_attitude',
  'equipment_handling'
]

const OperationalEvaluation: React.FC<FeedbackStepProps> = ({
  data,
  onUpdate,
  onNext,
  onBack
}) => {
  const { t } = useTranslation('feedback')

  const handleSelect = (key: OperationalKey, value: boolean) => {
    onUpdate({
      operational_scores: {
        ...data.operational_scores,
        [key]: value
      }
    })
  }

  const getScore = (key: OperationalKey): boolean | null => {
    return data.operational_scores[key]
  }

  const itemLabels: Record<OperationalKey, string> = {
    service_as_agreed: t('operational.items.service_as_agreed'),
    on_time: t('operational.items.on_time'),
    musical_quality: t('operational.items.musical_quality'),
    professional_attitude: t('operational.items.professional_attitude'),
    equipment_handling: t('operational.items.equipment_handling')
  }

  // Check if all items have been rated
  const allRated = operationalItems.every(
    key => data.operational_scores[key] !== null
  )

  return (
    <div className="flex flex-col items-center animate-fadeIn w-full px-2 sm:px-0">
      {/* Header */}
      <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-purple-100 flex items-center justify-center mb-3 sm:mb-4">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="sm:w-6 sm:h-6">
          <path d="M9 11L12 14L22 4" stroke="#7C3AED" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M21 12V19C21 19.5304 20.7893 20.0391 20.4142 20.4142C20.0391 20.7893 19.5304 21 19 21H5C4.46957 21 3.96086 20.7893 3.58579 20.4142C3.21071 20.0391 3 19.5304 3 19V5C3 4.46957 3.21071 3.96086 3.58579 3.58579C3.96086 3.21071 4.46957 3 5 3H16" stroke="#7C3AED" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>

      <h2 className="text-lg sm:text-xl font-bold text-gray-900 mb-2 text-center">
        {t('operational.title')}
      </h2>
      <p className="text-gray-500 text-xs sm:text-sm text-center mb-4 sm:mb-6 max-w-[280px] sm:max-w-xs">
        {t('operational.subtitle')}
      </p>

      {/* Operational Items */}
      <div className="w-full max-w-md mb-4 sm:mb-6">
        <div className="bg-gray-50 rounded-xl p-2.5 sm:p-4">
          {operationalItems.map((key, index) => (
            <div
              key={key}
              className={`flex items-center justify-between py-2 sm:py-3 ${index < operationalItems.length - 1 ? 'border-b border-gray-200' : ''
                }`}
            >
              <span className="text-xs sm:text-sm text-gray-700 flex-1 pr-2 sm:pr-4 leading-tight">
                {itemLabels[key]}
              </span>
              <div className="flex gap-1 sm:gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => handleSelect(key, false)}
                  className={`p-1.5 sm:p-2 rounded-full transition-all ${getScore(key) === false ? 'bg-red-50' : 'hover:bg-gray-100'
                    }`}
                >
                  <span className="[&>svg]:w-6 [&>svg]:h-6 sm:[&>svg]:w-7 sm:[&>svg]:h-7"><ThumbDownIcon active={getScore(key) === false} /></span>
                </button>
                <button
                  type="button"
                  onClick={() => handleSelect(key, true)}
                  className={`p-1.5 sm:p-2 rounded-full transition-all ${getScore(key) === true ? 'bg-green-50' : 'hover:bg-gray-100'
                    }`}
                >
                  <span className="[&>svg]:w-6 [&>svg]:h-6 sm:[&>svg]:w-7 sm:[&>svg]:h-7"><ThumbUpIcon active={getScore(key) === true} /></span>
                </button>
              </div>
            </div>
          ))}
        </div>
        <p className="text-[10px] sm:text-xs text-gray-400 mt-2 text-center">
          {t('operational.hint')}
        </p>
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
          className={`!bg-[#36DCDC] hover:!bg-[#2bc4c4] text-white !text-sm font-semibold py-3 rounded-full transition flex-1 ${!allRated ? 'opacity-50 cursor-not-allowed' : ''
            }`}
          onClick={onNext}
          disabled={!allRated}
        >
          {t('buttons.continue')}
        </DefaultButton>
      </div>
    </div>
  )
}

export default OperationalEvaluation
