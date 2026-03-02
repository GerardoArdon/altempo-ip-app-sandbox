import React, { Fragment } from 'react'
import cn from 'classnames'
import { useTranslation } from 'react-i18next'
import { FeedbackStep, FEEDBACK_STEPS } from '../types'

interface FeedbackStepperProps {
    currentStep: FeedbackStep
    onStepClick?: (step: FeedbackStep) => void
    completedSteps: FeedbackStep[]
}

const stepIcons: Record<FeedbackStep, React.ReactNode> = {
    overall_rating: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    ),
    comment: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M21 15C21 15.5304 20.7893 16.0391 20.4142 16.4142C20.0391 16.7893 19.5304 17 19 17H7L3 21V5C3 4.46957 3.21071 3.96086 3.58579 3.58579C3.96086 3.21071 4.46957 3 5 3H19C19.5304 3 20.0391 3.21071 20.4142 3.58579C20.7893 3.96086 21 4.46957 21 5V15Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    ),
    operational: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M9 11L12 14L22 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M21 12V19C21 19.5304 20.7893 20.0391 20.4142 20.4142C20.0391 20.7893 19.5304 21 19 21H5C4.46957 21 3.96086 20.7893 3.58579 20.4142C3.21071 20.0391 3 19.5304 3 19V5C3 4.46957 3.21071 3.96086 3.58579 3.58579C3.96086 3.21071 4.46957 3 5 3H16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    ),
    audience: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M17 21V19C17 17.9391 16.5786 16.9217 15.8284 16.1716C15.0783 15.4214 14.0609 15 13 15H5C3.93913 15 2.92172 15.4214 2.17157 16.1716C1.42143 16.9217 1 17.9391 1 19V21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M9 11C11.2091 11 13 9.20914 13 7C13 4.79086 11.2091 3 9 3C6.79086 3 5 4.79086 5 7C5 9.20914 6.79086 11 9 11Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M23 21V19C22.9993 18.1137 22.7044 17.2528 22.1614 16.5523C21.6184 15.8519 20.8581 15.3516 20 15.13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M16 3.13C16.8604 3.35031 17.623 3.85071 18.1676 4.55232C18.7122 5.25392 19.0078 6.11683 19.0078 7.005C19.0078 7.89318 18.7122 8.75608 18.1676 9.45769C17.623 10.1593 16.8604 10.6597 16 10.88" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    ),
    incidents: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M10.29 3.86L1.82 18C1.64 18.3024 1.54 18.6453 1.53 18.9945C1.52 19.3437 1.60 19.6909 1.76 20.0016C1.92 20.3123 2.16 20.5766 2.45 20.7699C2.75 20.9632 3.09 21.0789 3.44 21.107H20.56C20.91 21.0789 21.25 20.9632 21.55 20.7699C21.84 20.5766 22.08 20.3123 22.24 20.0016C22.4 19.6909 22.48 19.3437 22.47 18.9945C22.46 18.6453 22.36 18.3024 22.18 18L13.71 3.86C13.55 3.56611 13.31 3.32312 13.02 3.15448C12.73 2.98585 12.4 2.89725 12.06 2.89725C11.72 2.89725 11.39 2.98585 11.1 3.15448C10.8 3.32312 10.57 3.56611 10.41 3.86H10.29Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M12 9V13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M12 17H12.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    ),
    recommendation: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M14 9V5C14 4.46957 13.7893 3.96086 13.4142 3.58579C13.0391 3.21071 12.5304 3 12 3L7 10V21H17.28C17.7623 21.0055 18.2304 20.8364 18.5979 20.524C18.9654 20.2116 19.2077 19.7769 19.28 19.3L20.66 10.3C20.7035 10.0134 20.6842 9.72068 20.6033 9.44225C20.5225 9.16382 20.3821 8.90629 20.1919 8.68751C20.0016 8.46873 19.7661 8.29393 19.5016 8.17522C19.2371 8.0565 18.9499 7.99672 18.66 8H14Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M7 21H4C3.46957 21 2.96086 20.7893 2.58579 20.4142C2.21071 20.0391 2 19.5304 2 19V12C2 11.4696 2.21071 10.9609 2.58579 10.5858C2.96086 10.2107 3.46957 10 4 10H7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    )
}

const FeedbackStepper: React.FC<FeedbackStepperProps> = ({
    currentStep,
    onStepClick,
    completedSteps
}) => {
    const { t } = useTranslation('feedback')
    const currentIndex = FEEDBACK_STEPS.indexOf(currentStep)

    const stepLabels: Record<FeedbackStep, string> = {
        overall_rating: t('steps.overall_rating'),
        comment: t('steps.comment'),
        operational: t('steps.operational'),
        audience: t('steps.audience'),
        incidents: t('steps.incidents'),
        recommendation: t('steps.recommendation')
    }

    return (
        <div className="w-full mb-4 sm:mb-6 px-1">
            {/* Progress bar */}
            <div className="flex items-center justify-between mb-2 sm:mb-4">
                <span className="text-xs sm:text-sm text-gray-500">
                    {t('progress', { current: currentIndex + 1, total: FEEDBACK_STEPS.length })}
                </span>
                <span className="text-xs sm:text-sm font-semibold text-purple-600">
                    {Math.round(((currentIndex + 1) / FEEDBACK_STEPS.length) * 100)}%
                </span>
            </div>
            <div className="w-full h-1.5 sm:h-2 bg-gray-200 rounded-full overflow-hidden mb-3 sm:mb-6">
                <div
                    className="h-full bg-gradient-to-r from-purple-500 to-purple-600 rounded-full transition-all duration-300"
                    style={{ width: `${((currentIndex + 1) / FEEDBACK_STEPS.length) * 100}%` }}
                />
            </div>

            {/* Step indicators */}
            <div className="flex justify-between items-center w-full overflow-hidden">
                {FEEDBACK_STEPS.map((step, index) => {
                    const isCompleted = completedSteps.includes(step)
                    const isCurrent = step === currentStep
                    const isClickable = onStepClick && (isCompleted || index <= currentIndex)

                    return (
                        <Fragment key={step}>
                            <button
                                type="button"
                                onClick={() => isClickable && onStepClick(step)}
                                disabled={!isClickable}
                                className={cn(
                                    'flex flex-col items-center gap-0.5 transition-all duration-200 shrink-0',
                                    {
                                        'cursor-pointer hover:opacity-80': isClickable,
                                        'cursor-default': !isClickable
                                    }
                                )}
                            >
                                <div
                                    className={cn(
                                        'w-7 h-7 min-[375px]:w-8 min-[375px]:h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center transition-all duration-200',
                                        {
                                            'bg-gradient-to-r from-purple-500 to-purple-600 text-white shadow-lg': isCurrent,
                                            'bg-green-500 text-white': isCompleted && !isCurrent,
                                            'bg-gray-200 text-gray-400': !isCompleted && !isCurrent
                                        }
                                    )}
                                >
                                    {isCompleted && !isCurrent ? (
                                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="min-[375px]:w-[14px] min-[375px]:h-[14px] sm:w-4 sm:h-4">
                                            <path d="M20 6L9 17L4 12" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                                        </svg>
                                    ) : (
                                        <span className="[&>svg]:w-3.5 [&>svg]:h-3.5 min-[375px]:[&>svg]:w-4 min-[375px]:[&>svg]:h-4 sm:[&>svg]:w-5 sm:[&>svg]:h-5">{stepIcons[step]}</span>
                                    )}
                                </div>
                                <span
                                    className={cn(
                                        'text-[10px] sm:text-xs text-center hidden sm:block max-w-[60px] sm:max-w-[80px] leading-tight',
                                        {
                                            'text-purple-600 font-semibold': isCurrent,
                                            'text-green-600 font-medium': isCompleted && !isCurrent,
                                            'text-gray-400': !isCompleted && !isCurrent
                                        }
                                    )}
                                >
                                    {stepLabels[step]}
                                </span>
                            </button>
                        </Fragment>
                    )
                })}
            </div>
        </div>
    )
}

export default FeedbackStepper
