import CheckStartIcon from '@assets/icons/check-start.svg?react'
import React from 'react'
import { useTranslation } from 'react-i18next'

interface UserWelcomeProps {
  name: string
  typeLabel: string
  projectTypeName?: string
}

export const UserWelcome: React.FC<UserWelcomeProps> = ({
  name,
  typeLabel,
  projectTypeName
}) => {
  const { t } = useTranslation('common')
  
  // Use dynamic translation if projectTypeName is provided, otherwise fall back to typeLabel
  const displayLabel = projectTypeName 
    ? t(`dashboard.musician.projectTypes.${projectTypeName}`, { defaultValue: typeLabel })
    : typeLabel
  
  return (
    <div className="mb-5 pb-3 border-b border-gray-200 w-full">
      <div className="md:flex md:items-center md:gap-4 mb-5 md:mb-0">
        <h1 className="font-bold text-4xl my-5 flex flex-col md:flex-row md:items-center">
          {t('dashboard.musician.welcome.title', { name })}
        </h1>
        <span className="bg-gray-100 h-8 rounded-full py-1 px-2 font-medium text-secondary-500 text-sm inline-flex items-center gap-1">
          {displayLabel} <CheckStartIcon className="w-4 h-4" />
        </span>
      </div>
      <p>
        {t('dashboard.musician.welcome.description')}
      </p>
    </div>
  )
}
