import cn from 'classnames'
import { CommonPageProps } from '@/types'
import { Footer } from '@/components'
import { useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { useEffect } from 'react'

import styles from './styles'
import TitleHeader from '@/components/Title'
import AvailabilityToggle from '@/components/AvailabilityToggle'
import ServiceFormContainer from './components/ServiceForm/ServiceFormContainer'
import { useServiceFormStore } from './store/useServiceFormStore'

const NewService: React.FC<CommonPageProps> = () => {
  const navigate = useNavigate()
  const { t } = useTranslation('services')
  const { clearServices, setEditMode } = useServiceFormStore()
  
  // Clear form state and ensure we're in create mode when component mounts
  useEffect(() => {
    clearServices()
    setEditMode(false) // Explicitly set to create mode
  }, [])
  
  return (
    <div className={cn(styles)}>
      <AvailabilityToggle />

      <div className="w-full border-b border-gray-200 lg:h-36">
        <div className="w-[53%] text-left">
          <button
            onClick={() => navigate('/services')}
            className="mb-4 flex items-center text-sm text-gray-600 hover:text-gray-900 transition-colors"
          >
            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            {t('newService.backButton')}
          </button>
          
          <TitleHeader
            title={t('newService.title')}
            description={t('newService.description')}
          />
        </div>
      </div>
      
      <div className="w-full px-4 py-8 mb-20">
        <ServiceFormContainer />
      </div>
      
      <div className="w-full mt-5">
        <Footer />
      </div>
    </div>
  )
}

export default NewService
