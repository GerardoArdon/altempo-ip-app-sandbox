import cn from 'classnames'
import { CommonPageProps } from '@/types'
import { Buttons, Footer } from '@/components'
import { useNavigate } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'

import styles from './styles'
import TitleHeader from '@/components/Title'
import SectionInfo from './components/SectionInfo'
import { getHeaders, transformServiceData, calculateServiceStats } from './data/data'
import ServiceTable from './components/ServiceTable'
import AvailabilityToggle from '@/components/AvailabilityToggle'
import { useAuthStore } from '@/store/authStore'
import { useServiceStore } from './store/service.store'
import { isMusicProjectOwner } from '@/utils/profileUtils'

const Service: React.FC<CommonPageProps> = () => {
  const { t, i18n } = useTranslation('services')
  const navigate = useNavigate()
  const { musicProjectId, user } = useAuthStore()
  const { services, isLoading, error, fetchServices } = useServiceStore()
  
  const [tableData, setTableData] = useState<Record<string, any>[]>([])
  const [summaryStats, setSummaryStats] = useState<Array<{title: string, value: string | number}>>([])

  const canManageServices = user && musicProjectId && isMusicProjectOwner(user, musicProjectId)
  
  const tableHeaders = canManageServices ? [...getHeaders(t), t('page.table.headers.actions')] : getHeaders(t)

  useEffect(() => {
    if (musicProjectId) {
      fetchServices(musicProjectId)
    }
  }, [musicProjectId, fetchServices])

  // update transformed data when services change
  useEffect(() => {
    if (services.length > 0) {
      // Services are already in the correct API format
      const transformedData = transformServiceData(services, t, i18n.language)
      const stats = calculateServiceStats(services, t)
      
      setTableData(transformedData)
      setSummaryStats(stats)
    } else {
      setTableData([])
      setSummaryStats([
        { title: t('page.stats.activeServices'), value: 0 },
        { title: t('page.stats.inactiveServices'), value: 0 },
        { title: t('page.stats.mostCommonCategory'), value: t('page.stats.none') }
      ])
    }
  }, [services, t, i18n.language])
  
  return (
    <div className={cn(styles)}>
      <AvailabilityToggle />

      <TitleHeader
        title={t('page.title')}
        description={t('page.description')}
      />

      {isLoading && (
        <div className="flex items-center justify-center py-8">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-violet-600"></div>
          <span className="ml-2 text-gray-600">{t('page.loading')}</span>
        </div>
      )}

      {/* Error State */}
      {error && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-4">
          <div className="flex">
            <div className="text-red-400">⚠️</div>
            <div className="ml-3">
              <h3 className="text-sm font-medium text-red-800">{t('page.errors.title')}</h3>
              <div className="mt-2 text-sm text-red-700">{error}</div>
            </div>
          </div>
        </div>
      )}

      {!isLoading && (
        <>
          <div className="w-full">
            <SectionInfo data={summaryStats} />
          </div>

          <div className="flex items-start justify-between w-full mt-5">
            <div>
              <h2 className="text-lg font-semibold text-gray-900">
                {t('page.registered.title')}
              </h2>
              <p className="text-sm text-gray-500 mt-1">
                {t('page.registered.description')}
              </p>
            </div>

            <Buttons.DefaultButton
              className="submit-button"
              type="button"
              onClick={() => navigate('/services/new')}
            >
              <span className="paragraph-base">{t('page.buttons.newService')}</span>
            </Buttons.DefaultButton>
          </div>

          {/* Services Table or Empty State */}
          {tableData.length > 0 ? (
            <ServiceTable 
              headers={tableHeaders} 
              data={tableData} 
              rawServices={services}
            />
          ) : (
            <div className="bg-gray-50 border border-gray-200 rounded-lg p-8 text-center">
              <div className="flex flex-col items-center">
                <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center mb-4">
                  <span className="text-2xl text-gray-400">🎵</span>
                </div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  {t('page.empty.title')}
                </h3>
                <p className="text-gray-500 mb-4">
                  {t('page.empty.description')}
                </p>
                <Buttons.DefaultButton
                  className="submit-button"
                  type="button"
                  onClick={() => navigate('/services/new')}
                >
                  <span className="paragraph-base">{t('page.buttons.createFirstService')}</span>
                </Buttons.DefaultButton>
              </div>
            </div>
          )}
        </>
      )}

      <div className="w-full mt-5">
        <Footer />
      </div>
    </div>
  )
}

export default Service
