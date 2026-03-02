import React from 'react'
import { useTranslation } from 'react-i18next'

interface ServiceCategory {
  id: number
  name: string
  display_name: string
}

interface ServiceItem {
  id: number
  name: string
  display_name: string
}

interface SpecificService {
  id: number
  name: string
  display_name: string
}

export interface ServiceSummary {
  id: number
  title: string
  description: string
  category: ServiceCategory
  item: ServiceItem
  specific_service: SpecificService
  is_active: boolean
  created_at: string
  updated_at: string
  price?: number
  currency?: string
  rating?: number
}

interface ServiceCardProps {
  service: ServiceSummary
  onViewMore?: (service: ServiceSummary) => void
  showActions?: boolean
}

const ServiceCard: React.FC<ServiceCardProps> = ({ service, onViewMore, showActions = false }) => {
  const { t } = useTranslation('common')
  
  // Translate taxonomy names
  const translateTaxonomy = (type: 'category' | 'service', name: string, fallback: string) => {
    const key = `taxonomy.${type === 'category' ? 'categories' : 'services'}.${name}`
    const translated = t(key)
    return translated !== key ? translated : fallback
  }
  
  const categoryName = translateTaxonomy('category', service.category.name, service.category.display_name)
  const itemName = translateTaxonomy('service', service.item.name, service.item.display_name)
  const specificServiceName = translateTaxonomy('service', service.specific_service.name, service.specific_service.display_name)
  
  // Get category color for styling
  const getCategoryColor = () => {
    const categoryKey = service.category.name.toLowerCase()
    if (categoryKey.includes('aprendizaje') || categoryKey.includes('learning')) {
      return 'bg-purple-100 text-purple-800'
    } else if (categoryKey.includes('evento') || categoryKey.includes('event') || categoryKey.includes('ambientacion')) {
      return 'bg-red-100 text-red-800'
    } else if (categoryKey.includes('marketing')) {
      return 'bg-green-100 text-green-800'
    } else if (categoryKey.includes('terapia') || categoryKey.includes('therapy')) {
      return 'bg-yellow-100 text-yellow-800'
    }
    return 'bg-violet-100 text-violet-800'
  }

  // Format price display
  const formatPrice = () => {
    if (service.price) {
      const currency = service.currency || 'USD'
      return `${currency === 'USD' ? '$' : currency} ${service.price.toLocaleString()}`
    }
    return t('profile.serviceCard.priceOnRequest')
  }

  // Generate rating (use provided rating or generate mock)
  const rating = service.rating || (3.8 + (service.id % 10) * 0.1)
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
            <linearGradient id={`half-fill-${service.id}`}>
              <stop offset="50%" stopColor="#F59E0B" />
              <stop offset="50%" stopColor="#D1D5DB" />
            </linearGradient>
          </defs>
          <path fill={`url(#half-fill-${service.id})`} d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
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
    <div className="relative bg-white border border-gray-200 rounded-2xl shadow-lg p-6 hover:shadow-xl transition-shadow duration-300 flex flex-col justify-between h-full">
      {/* Status indicator */}
      {service.is_active && (
        <div className="absolute top-4 right-4">
          <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center" title={t('profile.serviceCard.serviceCompleted')}>
            <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
            </svg>
          </div>
        </div>
      )}

      {/* Main Content */}
      <div>
        {/* Header with Title and Category */}
        <div className="mb-4 pr-8">
          <h3 className="text-xl font-bold text-gray-900 leading-tight mb-3">
            {service.title}
          </h3>
          <span className={`inline-flex items-center text-xs font-semibold px-3 py-1 rounded-full ${getCategoryColor()}`}>
            {categoryName}
          </span>
        </div>

        {/* Service Details */}
        <div className="space-y-3 mb-4">
          {/* Service Item */}
          <div className="text-sm">
            <p className="font-medium text-gray-700 mb-1">{t('profile.serviceCard.service')}</p>
            <p className="text-gray-600">{itemName}</p>
          </div>

          {/* Specific Service */}
          {service.specific_service && (
            <div className="text-sm border-t pt-3">
              <p className="font-medium text-gray-700 mb-1">{t('profile.serviceCard.specialty')}</p>
              <p className="text-gray-600">{specificServiceName}</p>
            </div>
          )}
        </div>

        {/* Description */}
        {service.description && service.description.trim() !== '' && (
          <div className="text-sm text-gray-600 border-t pt-3 mb-4">
            <p className="line-clamp-3 leading-relaxed">{service.description}</p>
          </div>
        )}

        {/* Price */}
        <div className="mb-4 pt-2">
          <p className="text-lg font-bold text-gray-900">
            {formatPrice()}
          </p>
        </div>
      </div>

      {/* Footer with Rating and Actions */}
      <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-100">
        {/* Rating */}
        <div className="flex items-center">
          <div className="flex items-center space-x-1">
            {renderStars()}
          </div>
          <span className="text-gray-600 text-sm ml-2 font-medium">
            ({rating.toFixed(1)})
          </span>
        </div>

        {/* Action Button */}
        {showActions && (
          <button 
            onClick={handleViewMore}
            className="bg-purple-600 text-white font-bold py-2 px-4 rounded-lg hover:bg-purple-700 transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 text-sm"
          >
            {t('profile.serviceCard.viewMore')}
          </button>
        )}
      </div>
    </div>
  )
}

export default ServiceCard
