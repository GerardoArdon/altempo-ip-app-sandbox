import React from 'react'
import { useTranslation } from 'react-i18next'
import { ServiceFormData } from '../../types/serviceTaxonomy.types'
import { useServiceFormStore } from '../../store/useServiceFormStore'

interface ServiceCardProps {
  service: ServiceFormData
  onViewMore?: (service: ServiceFormData) => void
  showActions?: boolean
  className?: string
}

const ServiceListCard: React.FC<ServiceCardProps> = ({ 
  service, 
  onViewMore,
  showActions = true,
  className = '' 
}) => {
  const { t } = useTranslation('services')
  const { getCategory, getServiceItem, getSubService } = useServiceFormStore()

  // Get taxonomy info for display
  const category = getCategory(service.categoryId)
  const serviceItem = getServiceItem(service.categoryId, service.serviceItemId)
  const subService = getSubService(service.categoryId, service.serviceItemId, service.subServiceId)

  // Get category color for styling
  const getCategoryColor = () => {
    switch (service.categoryId) {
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

  // Get category display name with translation
  const getCategoryDisplayName = () => {
    if (!category) return t('serviceDisplay.card.defaultCategory', 'Category')
    const key = `taxonomy.categories.${category.name}`
    const translated = t(key)
    return translated !== key ? translated : category.name
  }

  // Format price display
  const formatPrice = () => {
    if (service.pricingIntervals && service.pricingIntervals.length > 0) {
      const basePrice = service.pricingIntervals.find(p => p.isBase) || service.pricingIntervals[0]
      const unitLabel = basePrice.unit === 'hours' ? t('serviceDisplay.card.hours') : t('serviceDisplay.card.minutes')
      return `$${basePrice.price.toLocaleString()} / ${basePrice.duration} ${unitLabel}`
    }
    if (service.price) {
      return `$${service.price.toLocaleString()}`
    }
    return t('serviceDisplay.card.priceOnRequest')
  }

  // Generate mock rating for demonstration (in real app, this would come from reviews)
  const generateMockRating = () => {
    const ratings = [4.2, 4.5, 4.7, 4.1, 4.8, 4.3, 4.6]
    return ratings[service.id.length % ratings.length]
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

  const handleViewMore = () => {
    if (onViewMore) {
      onViewMore(service)
    }
  }

  return (
    <div className={`bg-white rounded-2xl shadow-lg p-6 flex flex-col justify-between hover:shadow-xl transition-shadow duration-300 ${className}`}>
      {/* Main Content */}
      <div>
        {/* Header */}
        <div className="flex justify-between items-start mb-4">
          <h2 className="text-xl font-bold text-gray-900 leading-tight">
            {service.title || t('serviceDisplay.card.untitledService', 'Untitled Service')}
          </h2>
          <span className={`text-xs font-semibold px-2.5 py-1 rounded-full whitespace-nowrap ml-3 ${getCategoryColor()}`}>
            {getCategoryDisplayName()}
          </span>
        </div>

        {/* Description */}
        <p className="text-gray-600 mb-4 leading-relaxed">
          {service.description || 
           subService?.description || 
           serviceItem?.description
          }
        </p>

        {/* Price */}
        <div className="mb-4">
          <p className="text-lg font-bold text-gray-900">
            {formatPrice()}
          </p>
          {service.currency && service.currency !== 'USD' && (
            <p className="text-sm text-gray-500">
              {t('serviceDisplay.card.currency')} {service.currency}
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

        {/* Action Button */}
        {showActions && (
          <button 
            onClick={handleViewMore}
            className="bg-purple-600 text-white font-bold py-2 px-4 rounded-lg hover:bg-purple-700 transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2"
          >
            {t('serviceDisplay.buttons.viewMore')}
          </button>
        )}
      </div>

      {/* Status indicator (if service is not completed) */}
      {!service.isCompleted && (
        <div className="absolute top-2 right-2">
          <div className="w-3 h-3 bg-orange-400 rounded-full" title={t('serviceDisplay.card.inProgress', 'Service in progress')}></div>
        </div>
      )}

      {/* Completion indicator */}
      {service.isCompleted && (
        <div className="absolute top-2 right-2">
          <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center" title={t('serviceDisplay.card.completed', 'Service completed')}>
            <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
            </svg>
          </div>
        </div>
      )}
    </div>
  )
}

export default ServiceListCard
