import { Buttons, OptimizedImage } from '@/components'
import React from 'react'
import { useTranslation } from 'react-i18next'

interface PropsCardSteps {
  title: string
  description: string | string[]
  image?: string
  currentStep?: boolean
  textButton?: string
  completed: boolean
  locked?: boolean
  onClickBtn: () => void
}

const CardSteps = ({
  title,
  description,
  currentStep,
  image,
  textButton,
  completed,
  locked = false,
  onClickBtn
}: PropsCardSteps) => {
  const { t } = useTranslation('onboarding')
  const defaultTextButton = textButton || t('buttons.complete')
  
  return (
    <div
      className={`w-full flex flex-col h-full rounded-xl border-[2px] relative transition-all
        ${completed
          ? 'border-green-400 shadow-[0_0_10px_rgba(34,197,94,0.15),0_0_20px_rgba(34,197,94,0.1)]'
          : currentStep
            ? 'border-purple-400 shadow-[0_0_10px_rgba(151,63,255,0.15),0_0_20px_rgba(151,63,255,0.1)]'
            : locked
              ? 'border-gray-200 opacity-60 cursor-not-allowed'
              : 'border-gray-100'}
      `}
    >
      {completed && (
        <div className="absolute top-3 right-3 flex items-center gap-1 z-10">
          <span className="bg-green-400 text-white rounded-full p-1">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M7.5 13.5L4 10L5.41 8.59L7.5 10.67L14.59 3.59L16 5L7.5 13.5Z" fill="white"/>
            </svg>
          </span>
          <span className="text-white font-semibold text-sm bg-green-400 px-2 py-1 rounded-full">{t('buttons.completed')}</span>
        </div>
      )}
      {locked && (
        <div className="absolute top-3 right-3 flex items-center gap-1 z-10">
          <span className="bg-gray-400 text-white rounded-full p-1">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M15 7H14V5C14 2.79 12.21 1 10 1C7.79 1 6 2.79 6 5V7H5C3.9 7 3 7.9 3 9V17C3 18.1 3.9 19 5 19H15C16.1 19 17 18.1 17 17V9C17 7.9 16.1 7 15 7ZM10 14C8.9 14 8 13.1 8 12C8 10.9 8.9 10 10 10C11.1 10 12 10.9 12 12C12 13.1 11.1 14 10 14ZM12 7H8V5C8 3.9 8.9 3 10 3C11.1 3 12 3.9 12 5V7Z" fill="white"/>
            </svg>
          </span>
          <span className="text-white font-semibold text-sm bg-gray-400 px-2 py-1 rounded-full">{t('buttons.locked')}</span>
        </div>
      )}
  <div className="w-full p-1">
        <div className="img-container w-full h-64 bg-red-500 bg-gradient-to-b from-gray-50 to-white roun">
          {!image ? (
            <div className="space-y-4 px-4 py-5 w-full">
              <div className="flex items-center mb-6">
                <div className="rounded-full bg-main-100 h-16 w-16 flex items-center justify-center">
                  <svg
                    className="w-14 h-14 text-main-500"
                    aria-hidden="true"
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                  >
                    <path
                      fill="currentColor"
                      fill-rule="evenodd"
                      d="M12 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8Zm-2 9a4 4 0 0 0-4 4v1a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2v-1a4 4 0 0 0-4-4h-4Z"
                      clip-rule="evenodd"
                    />
                  </svg>
                </div>

                <div className="ml-auto space-y-2 text-right w-full max-w-xs">
                  <div className="h-4 bg-gray-300 rounded-xl w-full"></div>
                  <div className="h-4 bg-gray-300 rounded-xl w-3/5 ml-auto"></div>
                </div>
              </div>
              <div className="h-8 bg-gray-200 w-1/2 rounded-2xl"></div>
              <div className="h-4 bg-gray-100 rounded w-full"></div>
              <div className="h-4 bg-gray-50 rounded w-1/2"></div>
            </div>
          ) : (
            <OptimizedImage
              className="card-image object-cover w-full h-full"
              src={image}
              alt="sign-up"
              loading="lazy"
              blur
            />
          )}
        </div>
      </div>

      <div className="flex flex-col flex-1 px-4 py-3 mt-5">
        <div className="flex-1">
          <h2 className="font-semibold text-2xl mb-1">{title}</h2>
          <p className="text-gray-500 mb-8 mr-3">
            {Array.isArray(description) ? (
              <React.Fragment>
                {description?.map((individual_description, index) => (
                  <React.Fragment key={index}>
                    {individual_description}
                    <br />
                  </React.Fragment>
                ))}
              </React.Fragment>
            ) : (
              <React.Fragment>{description}</React.Fragment>
            )}
          </p>
        </div>
        <div className="pt-3 border-t-[1px] border-t-gray-200">
          <Buttons.DefaultButton
            className="submit-button"
            type="button"
            onClick={onClickBtn}
            disabled={completed || locked}
          >
            <span className="paragraph-base">
              {completed ? t('buttons.completed') : locked ? t('buttons.locked') : defaultTextButton}
            </span>
          </Buttons.DefaultButton>
        </div>
      </div>
    </div>
  )
}

export default CardSteps
