import React, { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { useAuthStore } from '@/store/authStore'
import { api } from '@/services/apiService'
import { Loader } from '@/components'
import { ApiServiceResponse } from '../Services/store/service.store'

interface ServiceDisplayCardProps {
  service: ApiServiceResponse
  isPrivateView: boolean
}

const ServiceDisplayCard: React.FC<ServiceDisplayCardProps> = ({ service, isPrivateView }) => {
  const { t } = useTranslation('services')
  
  // Get category color for styling
  const getCategoryColor = () => {
    switch (service.category.name) {
      case 'aprendizaje':
        return 'bg-purple-100 text-purple-800'
      case 'eventos-ambientacion':
        return 'bg-red-100 text-red-800'
      case 'marketing-musical':
        return 'bg-green-100 text-green-800'
      case 'musicoterapia':
        return 'bg-yellow-100 text-yellow-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  // Format price display
  const formatPrice = () => {
    if (service.pricing_intervals && service.pricing_intervals.length > 0) {
      const basePrice = service.pricing_intervals.find((p: any) => p.is_base) || service.pricing_intervals[0]
      const unit = basePrice.unit === 'hours' ? t('serviceDisplay.card.hours') : t('serviceDisplay.card.minutes')
      return `$${basePrice.price.toLocaleString()} / ${basePrice.duration} ${unit}`
    }
    if (service.extra_fields?.base_price) {
      return `$${service.extra_fields.base_price.toLocaleString()}`
    }
    return t('serviceDisplay.card.priceOnRequest')
  }

  // Generate mock rating for demonstration
  const generateMockRating = () => {
    const ratings = [4.2, 4.5, 4.7, 4.1, 4.8, 4.3, 4.6]
    return ratings[service.id % ratings.length]
  }

  const rating = generateMockRating()
  const fullStars = Math.floor(rating)
  const hasHalfStar = rating % 1 >= 0.5

  const renderStars = () => {
    const stars = []
    
    // Full stars
    for (let i = 0; i < fullStars; i++) {
      stars.push(
        <svg key={`full-${i}`} className="w-4 h-4 text-yellow-500 fill-current" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      )
    }
    
    // Half star
    if (hasHalfStar) {
      stars.push(
        <svg key="half" className="w-4 h-4 text-yellow-500" viewBox="0 0 20 20">
          <defs>
            <linearGradient id="half-fill">
              <stop offset="50%" stopColor="#F59E0B" />
              <stop offset="50%" stopColor="#D1D5DB" />
            </linearGradient>
          </defs>
          <path fill="url(#half-fill)" d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      )
    }
    
    // Empty stars
    const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0)
    for (let i = 0; i < emptyStars; i++) {
      stars.push(
        <svg key={`empty-${i}`} className="w-4 h-4 text-gray-300 fill-current" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      )
    }
    
    return stars
  }

  return (
    <div className={`bg-white rounded-2xl shadow-lg p-6 flex flex-col justify-between hover:shadow-xl transition-shadow duration-300 relative ${!service.is_active && isPrivateView ? 'opacity-75' : ''}`}>
      {/* Inactive Badge (Private View Only) */}
      {isPrivateView && !service.is_active && (
        <div className="absolute top-4 right-4">
          <span className="px-3 py-1 bg-gray-200 text-gray-700 text-xs font-semibold rounded-full">
            {t('serviceDisplay.status.inactive')}
          </span>
        </div>
      )}

      {/* Active Badge (Always shown when active) */}
      {service.is_active && (
        <div className="absolute top-4 right-4">
          <span className="px-3 py-1 bg-green-100 text-green-800 text-xs font-semibold rounded-full">
            {t('serviceDisplay.status.active')}
          </span>
        </div>
      )}

      {/* Main Content */}
      <div>
        {/* Header */}
        <div className="flex justify-between items-start mb-4 pr-20">
          <h2 className="text-xl font-bold text-gray-900 leading-tight">
            {service.title}
          </h2>
        </div>

        {/* Category Badge */}
        <div className="mb-4">
          <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${getCategoryColor()}`}>
            {service.category.display_name}
          </span>
        </div>

        {/* Service Item & Specific Service */}
        <div className="mb-4 space-y-2">
          <div className="text-sm">
            <span className="font-medium text-gray-700">{t('serviceDisplay.card.service')} </span>
            <span className="text-gray-600">{service.item.display_name}</span>
          </div>
          {service.specific_service && (
            <div className="text-sm">
              <span className="font-medium text-gray-700">{t('serviceDisplay.card.specialty')} </span>
              <span className="text-gray-600">{service.specific_service.display_name}</span>
            </div>
          )}
        </div>

        {/* Description */}
        <p className="text-gray-600 mb-4 leading-relaxed line-clamp-3">
          {service.description}
        </p>

        {/* Price */}
        <div className="mb-4">
          <p className="text-lg font-bold text-gray-900">
            {formatPrice()}
          </p>
          {service.extra_fields?.currency && service.extra_fields.currency !== 'USD' && (
            <p className="text-sm text-gray-500">
              {t('serviceDisplay.card.currency')} {service.extra_fields.currency}
            </p>
          )}
        </div>
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between mt-6 pt-4 border-t border-gray-100">
        {/* Rating */}
        <div className="flex items-center">
          <div className="flex items-center space-x-1">
            {renderStars()}
          </div>
          <span className="text-gray-600 text-sm ml-2">
            ({rating.toFixed(1)})
          </span>
        </div>

        {/* Action Button (only for active services or private view) */}
        {(service.is_active || isPrivateView) && (
          <button 
            className="bg-purple-600 text-white font-bold py-2 px-4 rounded-lg hover:bg-purple-700 transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"
            disabled={!service.is_active}
          >
            {service.is_active ? t('serviceDisplay.buttons.viewMore') : t('serviceDisplay.buttons.notAvailable')}
          </button>
        )}
      </div>
    </div>
  )
}

const ServiceDisplayPage: React.FC = () => {
  const { t } = useTranslation('services')
  const { musicProjectId: urlMusicProjectId } = useParams<{ musicProjectId: string }>()
  const { musicProjectId: currentUserProjectId } = useAuthStore()
  const navigate = useNavigate()
  const [services, setServices] = useState<ApiServiceResponse[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [musicianName, setMusicianName] = useState<string>('')

  // Determine if this is a private view (user viewing their own services)
  const targetProjectId = urlMusicProjectId ? parseInt(urlMusicProjectId) : currentUserProjectId
  const isPrivateView = targetProjectId === currentUserProjectId

  useEffect(() => {
    const fetchServices = async () => {
      if (!targetProjectId) {
        setError(t('serviceDisplay.errors.noProjectSpecified'))
        setIsLoading(false)
        return
      }

      setIsLoading(true)
      setError(null)

      try {
        const response = await api.get<ApiServiceResponse[]>(
          `/musician/projects/${targetProjectId}/services/`
        )

        console.log('Services API Response:', response)

        if (response && response.data) {
          // Ensure response.data is an array
          let servicesData: ApiServiceResponse[] = Array.isArray(response.data) 
            ? response.data 
            : (response.data as any).results || []

          console.log('Processed services data:', servicesData)

          // Filter out inactive services for public view
          if (!isPrivateView) {
            servicesData = servicesData.filter(service => service.is_active)
          }

          setServices(servicesData)

          // Fetch musician name
          try {
            const projectResponse = await api.get(`/music-projects/${targetProjectId}/`)
            if (projectResponse && projectResponse.data) {
              setMusicianName((projectResponse.data as any).name || t('serviceDisplay.title.servicesOf', { name: 'Músico' }).split(' ').pop() || 'Músico')
            }
          } catch (err) {
            console.error('Error fetching project name:', err)
            setMusicianName(t('serviceDisplay.title.servicesOf', { name: 'Músico' }).split(' ').pop() || 'Músico')
          }
        } else {
          setError(t('serviceDisplay.errors.couldNotLoad'))
        }
      } catch (err: any) {
        console.error('Error fetching services:', err)
        setError(err?.message || t('serviceDisplay.errors.genericError'))
      } finally {
        setIsLoading(false)
      }
    }

    fetchServices()
  }, [targetProjectId, isPrivateView])

  if (isLoading) {
    return (
      <div className="max-w-7xl mx-auto py-12">
        <div className="text-center">
          <Loader loading={true} />
          <p className="mt-4 text-gray-600">{t('serviceDisplay.loading.title')}</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="max-w-7xl mx-auto py-12">
        <div className="bg-red-50 border border-red-200 rounded-md p-6">
          <div className="flex">
            <div className="flex-shrink-0">
              <svg className="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
              </svg>
            </div>
            <div className="ml-3">
              <h3 className="text-sm font-medium text-red-800">{t('serviceDisplay.errors.title')}</h3>
              <div className="mt-2 text-sm text-red-700">
                <p>{error}</p>
              </div>
              <div className="mt-4">
                <button
                  onClick={() => navigate(-1)}
                  className="bg-red-100 px-3 py-2 rounded-md text-red-800 hover:bg-red-200 text-sm"
                >
                  {t('serviceDisplay.buttons.back')}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              {isPrivateView ? t('serviceDisplay.title.myServices') : t('serviceDisplay.title.servicesOf', { name: musicianName })}
            </h1>
            <p className="text-gray-600 mt-2">
              {services.length === 0 
                ? isPrivateView 
                  ? t('serviceDisplay.count.noServices')
                  : t('serviceDisplay.count.noServicesPublic')
                : `${services.length} ${t(`serviceDisplay.count.service_${services.length === 1 ? 'one' : 'other'}`, { count: services.length })} ${isPrivateView ? '' : t(`serviceDisplay.count.available_${services.length === 1 ? 'one' : 'other'}`)}`
              }
            </p>
            {isPrivateView && services.length > 0 && (
              <p className="text-sm text-gray-500 mt-1">
                {t('serviceDisplay.preview.description')}
              </p>
            )}
          </div>
          
          <div className="flex items-center space-x-3">
            <button
              onClick={() => navigate(-1)}
              className="px-4 py-2 bg-gray-100 text-gray-700 rounded-md hover:bg-gray-200 transition-colors"
            >
              {t('serviceDisplay.buttons.back')}
            </button>
            {isPrivateView && (
              <button
                onClick={() => navigate('/services/new')}
                className="px-4 py-2 bg-violet-600 text-white rounded-md hover:bg-violet-700 transition-colors"
              >
                {t('serviceDisplay.buttons.createService')}
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Services Grid */}
      {services && services.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => (
            <ServiceDisplayCard 
              key={service.id} 
              service={service} 
              isPrivateView={isPrivateView}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <div className="w-24 h-24 bg-violet-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-12 h-12 text-violet-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a1 1 0 011-1h1a1 1 0 011 1v1m-4 0h4m6 0V5a1 1 0 011-1h1a1 1 0 011 1v1m-4 0h4" />
            </svg>
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            {isPrivateView ? t('serviceDisplay.empty.title') : t('serviceDisplay.empty.titlePublic')}
          </h3>
          <p className="text-gray-500 max-w-md mx-auto">
            {isPrivateView 
              ? t('serviceDisplay.empty.description')
              : t('serviceDisplay.empty.descriptionPublic')
            }
          </p>
          {isPrivateView && (
            <button
              onClick={() => navigate('/services/new')}
              className="mt-6 px-6 py-3 bg-violet-600 text-white rounded-lg hover:bg-violet-700 transition-colors"
            >
              {t('serviceDisplay.empty.createFirstService')}
            </button>
          )}
        </div>
      )}
    </div>
  )
}

export default ServiceDisplayPage
