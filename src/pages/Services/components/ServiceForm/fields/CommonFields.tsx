import React from 'react'
import { useTranslation } from 'react-i18next'
import { ServiceFormData } from '../../../types/serviceForm.types'
import { serviceTypeOptions, teachingSubTypes, recordingSubTypes, performanceSubTypes, currencies } from '../../../data/serviceTemplates'

interface CommonFieldsProps {
  service: ServiceFormData
  onUpdate: (updates: Partial<ServiceFormData>) => void
}

const CommonFields: React.FC<CommonFieldsProps> = ({ service, onUpdate }) => {
  const { t } = useTranslation('services')
  const getSubTypeOptions = (type: string) => {
    switch (type) {
      case 'teaching':
        return teachingSubTypes
      case 'recording':
        return recordingSubTypes
      case 'performance':
        return performanceSubTypes
      default:
        return []
    }
  }

  const subTypeOptions = getSubTypeOptions(service.type)

  return (
    <div className="space-y-6">
      <div>
        <h4 className="text-lg font-medium text-gray-900 mb-4">{t('fields.common.basicInfo')}</h4>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Service Type */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {t('fields.common.serviceType')} *
            </label>
            <select
              value={service.type}
              onChange={(e) => onUpdate({ type: e.target.value as ServiceFormData['type'], subType: '' })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-violet-500 focus:border-violet-500"
            >
              {serviceTypeOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.icon} {t(`fields.options.serviceTypes.${option.value}`)}
                </option>
              ))}
            </select>
          </div>

          {/* Sub Type */}
          {subTypeOptions.length > 0 && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                {t('fields.common.serviceCategory')}
              </label>
              <select
                value={service.subType || ''}
                onChange={(e) => onUpdate({ subType: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-violet-500 focus:border-violet-500"
              >
                <option value="">{t('fields.common.selectCategory')}</option>
                {subTypeOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>
          )}
        </div>

        <div className="mt-6">
          {/* Service Title */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {t('fields.common.serviceTitle')} *
            </label>
            <input
              type="text"
              value={service.title}
              onChange={(e) => onUpdate({ title: e.target.value })}
              placeholder={t('fields.common.serviceTitlePlaceholder')}
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-violet-500 focus:border-violet-500"
            />
          </div>

          {/* Service Description */}
          <div className="mt-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {t('fields.common.serviceDescription')} *
            </label>
            <textarea
              value={service.description}
              onChange={(e) => onUpdate({ description: e.target.value })}
              placeholder={t('fields.common.serviceDescriptionPlaceholder')}
              rows={4}
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-violet-500 focus:border-violet-500"
            />
            <p className="text-xs text-gray-500 mt-1">
              {t('fields.common.charactersCount', { count: service.description.length })}
            </p>
          </div>
        </div>

        {/* Pricing */}
        <div className="mt-6">
          <h5 className="text-md font-medium text-gray-900 mb-3">{t('fields.common.pricing')}</h5>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                {t('fields.common.price')} *
              </label>
              <input
                type="number"
                min="0"
                step="0.01"
                value={service.price}
                onChange={(e) => onUpdate({ price: parseFloat(e.target.value) || 0 })}
                placeholder="0.00"
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-violet-500 focus:border-violet-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                {t('fields.common.currency')}
              </label>
              <select
                value={service.currency}
                onChange={(e) => onUpdate({ currency: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-violet-500 focus:border-violet-500"
              >
                {currencies.map((currency) => (
                  <option key={currency.value} value={currency.value}>
                    {currency.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CommonFields
