import React from 'react'
import { useTranslation } from 'react-i18next'

interface StepProgressProps {
  currentStep: number
  totalSteps: number
  title: string
  description: string
  progress?: number
}

const StepProgress: React.FC<StepProgressProps> = ({
  currentStep,
  totalSteps,
  title,
  description,
  progress
}) => {
  const { t } = useTranslation('common')
  const progressRatio = progress !== undefined 
    ? progress / 100 
    : Math.min(currentStep / totalSteps, 1)
  const remainingRatio = 1 - progressRatio
  const displayProgress = Math.round(progressRatio * 100)

  return (
    <div className="w-full max-w-7xl mx-auto space-y-2">
      <div className="pt-1">
        <h2 className="text-center font-bold text-lg text-gray-900">
          {title}
        </h2>
        <p className="text-center text-sm text-gray-700">{description}</p>
      </div>

      <div className="flex w-full h-2 gap-5">
        <div
          className="rounded-full bg-purple-600 transition-all duration-300"
          style={{ width: `${progressRatio * 100}%` }}
        />
        <div
          className="rounded-full bg-gray-200 transition-all duration-300"
          style={{ width: `${remainingRatio * 100}%` }}
        />
      </div>
      <div className="flex justify-between items-center">
        <div className="text-sm text-gray-600">
          {displayProgress === 100 
            ? t('dashboard.musician.stepProgress.profileComplete')
            : t('dashboard.musician.stepProgress.stepInProgress', { current: currentStep, total: totalSteps })}
        </div>
        <div className="text-sm font-semibold text-purple-600">
          {displayProgress}%
        </div>
      </div>
    </div>
  )
}

export default StepProgress
