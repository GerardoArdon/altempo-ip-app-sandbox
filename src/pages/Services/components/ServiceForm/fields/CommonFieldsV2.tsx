import React, { useCallback } from 'react'
import { useTranslation } from 'react-i18next'
import { ServiceFormData, PricingInterval } from '../../../types/serviceTaxonomy.types'
import { useServiceFormStore } from '../../../store/useServiceFormStore'
import { useProjectConstraints } from '../../../hooks'
import { Text, TextArea, Select } from '@/components/Inputs'
import { SelectOption } from '@/types'
import DynamicField from './DynamicField'
import DynamicPricingTable from './DynamicPricingTable'
import InstrumentSelector from './InstrumentSelector'
import { InfoCallout } from '@/components/Callouts'

interface CommonFieldsV2Props {
  service: ServiceFormData
  onUpdate: (updates: Partial<ServiceFormData>) => void
}

const CommonFieldsV2: React.FC<CommonFieldsV2Props> = ({ service, onUpdate }) => {
  const { t } = useTranslation('services')
  const { taxonomy, getCategory, getServiceItem, getSubService, getAttributeSpecs, validateService } = useServiceFormStore()
  const { constraints, filterServiceItems, filterSubServices, getProjectValidationMessage } = useProjectConstraints()

  // Helper to normalize names for translation keys
  const normalizeName = (name: string): string => {
    return name
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '') // Remove accents
      .replace(/\s+/g, '-') // Replace spaces with hyphens
      .trim()
  }

  // Helper to translate taxonomy names with fallback strategies
  const translateTaxonomy = (type: 'categories' | 'services', name: string): string => {
    // Strategy 1: Try direct translation key (handles snake_case identifiers like "composition_arrangements")
    const directKey = `taxonomy.${type}.${name}`
    const directTranslation = t(directKey)
    console.log(directKey, directTranslation);
    if (directTranslation !== directKey) {
      return directTranslation
    }
    
    // Strategy 2: Try with underscores replaced by hyphens (in case name has hyphens but key uses underscores)
    const underscoreKey = `taxonomy.${type}.${name.replace(/-/g, '_')}`
    const underscoreTranslation = t(underscoreKey)
    console.log(underscoreKey, underscoreTranslation);
    if (underscoreTranslation !== underscoreKey) {
      return underscoreTranslation
    }
    
    // Strategy 3: Try normalized name (e.g., "Aprendizaje musical" -> "aprendizaje-musical")
    const normalizedKey = `taxonomy.${type}.${normalizeName(name)}`
    const normalizedTranslation = t(normalizedKey)
    console.log(normalizedKey, normalizedTranslation);
    if (normalizedTranslation !== normalizedKey) {
      return normalizedTranslation
    }
    
    // Strategy 4: Try normalized with underscores instead of hyphens
    const normalizedUnderscoreKey = `taxonomy.${type}.${normalizeName(name).replace(/-/g, '_')}`
    const normalizedUnderscoreTranslation = t(normalizedUnderscoreKey)
    console.log(normalizedUnderscoreKey, normalizedUnderscoreTranslation);
    if (normalizedUnderscoreTranslation !== normalizedUnderscoreKey) {
      return normalizedUnderscoreTranslation
    }
    
    // Fallback: Return name as-is (will show identifier if translation not found)
    return name
  }

  const validation = validateService(service.id)
  const selectedCategory = getCategory(service.categoryId)
  const selectedServiceItem = getServiceItem(service.categoryId, service.serviceItemId)
  const selectedSubService = getSubService(service.categoryId, service.serviceItemId, service.subServiceId)
  const attributeSpecs = getAttributeSpecs(service.categoryId, service.serviceItemId, service.subServiceId)

  // Apply project constraints to filter available options
  const filteredTaxonomy = taxonomy.map(category => filterServiceItems(category))
  const filteredSelectedCategory = selectedCategory ? filterServiceItems(selectedCategory) : null
  const filteredSelectedServiceItem = selectedServiceItem ? filterSubServices(service.categoryId, selectedServiceItem) : null

  const categoryOptions: SelectOption[] = filteredTaxonomy.map(cat => ({
    value: cat.id,
    label: translateTaxonomy('categories', cat.name)
  }))

  const serviceItemOptions: SelectOption[] = filteredSelectedCategory?.serviceItems.map(item => ({
    value: item.id,
    label: translateTaxonomy('services', item.name)
  })) || []

  const subServiceOptions: SelectOption[] = filteredSelectedServiceItem?.subServices.map((sub: any) => ({
    value: sub.id,
    label: translateTaxonomy('services', sub.name)
  })) || []

  const handleCategoryChange = (categoryId: string) => {
    onUpdate({
      categoryId,
      serviceItemId: '', // Reset service item when category changes
      subServiceId: '', // Reset sub-service when category changes
      attributes: {} // Reset attributes when category changes
    })
  }

  const handleServiceItemChange = (serviceItemId: string) => {
    onUpdate({
      serviceItemId,
      subServiceId: '', // Reset sub-service when service item changes
      attributes: {} // Reset attributes when service item changes
    })
  }

  const handleSubServiceChange = (subServiceId: string) => {
    onUpdate({
      subServiceId,
      attributes: {} // Reset attributes when sub-service changes
    })
  }

  const handleAttributeChange = (attributeId: string, value: any) => {
    onUpdate({
      attributes: {
        ...service.attributes,
        [attributeId]: value
      }
    })
  }

  const handlePricingIntervalsChange = useCallback((intervals: PricingInterval[]) => {
    onUpdate({
      pricingIntervals: intervals,
    })
  }, [onUpdate])

  return (
    <div className="space-y-6">
      {/* Project Constraints Info */}
      {constraints.projectType && (
        <div className="ml-3">
          <InfoCallout
            title={constraints.projectType === 'INDIVIDUAL' ? t('formV2.common.projectIndividual') : t('formV2.common.projectGroup')}
            text={getProjectValidationMessage() || t('formV2.common.projectValidationError')}
          />
        </div>
      )}

      <div>
        <h4 className="text-lg font-medium text-gray-900 mb-4">{t('formV2.common.basicInfo')}</h4>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Service Category */}
          <div>
            <Select
              label={t('formV2.common.serviceCategory')}
              options={categoryOptions}
              selectedValue={categoryOptions.find(opt => opt.value === service.categoryId)}
              onSelectChange={(option) => handleCategoryChange(option?.value as string || '')}
              error={validation.errors.categoryId}
              helperText={t('formV2.common.serviceCategoryHelper')}
            />
          </div>

          {/* Service Item */}
          {service.categoryId && serviceItemOptions.length > 0 && (
            <div>
              <Select
                label={t('formV2.common.serviceElement')}
                options={serviceItemOptions}
                selectedValue={serviceItemOptions.find(opt => opt.value === service.serviceItemId)}
                onSelectChange={(option) => handleServiceItemChange(option?.value as string || '')}
                error={validation.errors.serviceItemId}
                helperText={t('formV2.common.serviceElementHelper')}
              />
            </div>
          )}

          {/* No service items available message */}
          {service.categoryId && serviceItemOptions.length === 0 && service.categoryId === 'eventos-ambientacion' && (
            <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
              <div className="flex items-start">
                <div className="flex-shrink-0">
                  <svg className="h-5 w-5 text-orange-400" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                  </svg>
                </div>
                <div className="ml-3">
                  <h4 className="text-sm font-medium text-orange-800">
                    {t('formV2.common.noServiceElementsAvailable')}
                  </h4>
                  <p className="text-sm text-orange-700 mt-1">
                    {constraints.projectType === 'INDIVIDUAL'
                      ? t('formV2.common.individualProjectRestriction')
                      : constraints.projectType === 'GROUP'
                        ? t('formV2.common.groupProjectRestriction')
                        : t('formV2.common.cannotDetermineServices')
                    }
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Service Item Info */}
        {selectedServiceItem && (
          <div className="mt-4 p-4 bg-gray-50 rounded-lg">
            <h5 className="font-medium text-gray-900">{translateTaxonomy('services', selectedServiceItem.name)}</h5>
            {selectedServiceItem.description && (
              <p className="text-sm text-gray-600 mt-1">{selectedServiceItem.description}</p>
            )}
          </div>
        )}

        {/* Service Sub-Type */}
        {service.serviceItemId && subServiceOptions.length > 0 && (
          <div className="mt-6">
            <Select
              label={t('formV2.common.serviceType')}
              options={subServiceOptions}
              selectedValue={subServiceOptions.find(opt => opt.value === service.subServiceId)}
              onSelectChange={(option) => handleSubServiceChange(option?.value as string || '')}
              error={validation.errors.subServiceId}
              helperText={t('formV2.common.serviceTypeHelper')}
            />
          </div>
        )}

        {/* No sub-services available for dynamic groups */}
        {service.serviceItemId === 'presentaciones-vivo-ambientacion-produccion-corporativa-grupos-dinamicos' && subServiceOptions.length === 0 && (
          <div className="mt-6">
            <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
              <div className="flex items-start">
                <div className="flex-shrink-0">
                  <svg className="h-5 w-5 text-orange-400" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                  </svg>
                </div>
                <div className="ml-3">
                  <h4 className="text-sm font-medium text-orange-800">
                    {t('formV2.common.noDynamicGroupsAvailable')}
                  </h4>
                  <p className="text-sm text-orange-700 mt-1">
                    {t('formV2.common.projectMemberCount', { count: constraints.memberCount })} {t('formV2.common.needMoreMembers')}
                    {constraints.memberCount === 1 && (
                      <span className="block mt-1">
                        <a href="/members" className="font-medium underline hover:text-orange-600">
                          {t('formV2.common.inviteMoreMembers')}
                        </a>
                      </span>
                    )}
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Selected Service Info */}
        {selectedSubService && (
          <div className="mt-4 p-4 bg-gray-50 rounded-lg">
            <h5 className="font-medium text-gray-900">{translateTaxonomy('services', selectedSubService.name)}</h5>
            {selectedSubService.description && (
              <p className="text-sm text-gray-600 mt-1">{selectedSubService.description}</p>
            )}
          </div>
        )}

        <div className="mt-6">
          {/* Service Title */}
          <div>
            <Text
              label={t('formV2.common.serviceTitle')}
              value={service.title}
              onChange={(e) => onUpdate({ title: (e.target as HTMLInputElement).value })}
              placeholder={t('formV2.common.serviceTitlePlaceholder')}
              error={validation.errors.title}
              helperText={t('formV2.common.serviceTitleHelper')}
            />
          </div>

          {/* Service Description */}
          <div className="mt-4">
            <TextArea
              label={t('formV2.common.serviceDescription')}
              value={service.description || ''}
              onValueChange={(value) => onUpdate({ description: value })}
              placeholder={t('formV2.common.serviceDescriptionPlaceholder')}
              characterLimit={500}
              optional
              helperText={validation.warnings.description || t('formV2.common.serviceDescriptionHelper')}
            />
          </div>
        </div>

        {/* Pricing */}
        <div className="mt-6">
          <DynamicPricingTable
            initialPricing={service.pricingIntervals || [{
              id: 'base',
              duration: 1,
              unit: 'hours',
              price: service.price || 0,
              isBase: true
            }]}
            onChange={handlePricingIntervalsChange}
          />
        </div>

        {/* Instrument Selection */}
        <div className="mt-6">
          <InstrumentSelector
            categoryId={service.categoryId}
            serviceItemId={service.serviceItemId}
            subServiceId={service.subServiceId}
            selectedInstruments={service.selectedInstruments || []}
            selectedInstrumentSet={service.selectedInstrumentSet}
            onInstrumentsChange={(instruments) => onUpdate({ selectedInstruments: instruments })}
            onInstrumentSetChange={(setId) => onUpdate({ selectedInstrumentSet: setId })}
            error={validation.errors.instruments}
          />
        </div>
      </div>

      {/* Dynamic Attributes */}
      {attributeSpecs.length > 0 && (
        <div>
          <h4 className="text-lg font-medium text-gray-900 mb-4">{t('formV2.common.serviceDetails')}</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {attributeSpecs.map((spec) => (
              <DynamicField
                key={spec.id}
                spec={spec}
                value={service.attributes[spec.id]}
                onChange={(value) => handleAttributeChange(spec.id, value)}
                error={validation.errors[`attributes.${spec.id}`]}
                warning={validation.warnings[`attributes.${spec.id}`]}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default CommonFieldsV2
