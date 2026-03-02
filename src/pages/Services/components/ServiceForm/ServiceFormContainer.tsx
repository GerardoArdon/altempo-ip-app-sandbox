import React, { useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { useServiceFormStore } from '../../store/useServiceFormStore'
import { useServiceCreation } from '../../hooks/useServiceCreation'
import { useServiceStore, getCategoryIdFromSlug } from '../../store/service.store'
import { useAuthStore } from '@/store/authStore'
import { useNavigate } from 'react-router-dom'
import { useOnboardingNavigation } from '@/hooks'
import ServiceCard from './ServiceCard'
import TemplateSelector from './TemplateSelector'
import DefaultsModal from './DefaultsModal'
import ServiceListCard from '../ServiceCard'
import InfoCallout from '@/components/Callouts/InfoCallout'

const ServiceFormContainer: React.FC = () => {
  const { t } = useTranslation('services')
  const { 
    services, 
    previewMode, 
    editMode, 
    editingServiceId,
    setPreviewMode, 
    recalculateCompletionStatus,
    clearServices 
  } = useServiceFormStore()
  const { isCreating, error, createServices, clearError } = useServiceCreation()
  const { updateService } = useServiceStore()
  const { musicProjectId } = useAuthStore()
  const navigate = useNavigate()
  const { completeCurrentStep } = useOnboardingNavigation()

  // Recalculate completion status on mount and when services change
  useEffect(() => {
    recalculateCompletionStatus()
  }, [recalculateCompletionStatus])

  // Clear errors when component mounts
  useEffect(() => {
    if (error) {
      clearError()
    }
  }, [])

  const completedServices = services.filter(s => s.isCompleted)
  const totalServices = services.length

  const handleCreateServices = async () => {
    if (completedServices.length === 0) {
      alert(t('form.container.alerts.noCompletedServices'))
      return
    }

    try {
      await createServices()
      
      if (!error) {
        alert(t('form.container.alerts.servicesCreated', { count: completedServices.length }))
        
        // Complete onboarding step after successful service creation
        await completeCurrentStep({
          showContinuePrompt: true,
          autoRedirect: false
        })
      }
    } catch (err) {
      // Error is already handled by the hook
      console.error('Error creating services:', err)
    }
  }

  // Handle updating existing service
  const handleUpdateService = async () => {
    if (!editMode || !editingServiceId || !musicProjectId) return
    
    const serviceToUpdate = services[0] // In edit mode, there should only be one service
    if (!serviceToUpdate || !serviceToUpdate.isCompleted) {
      alert(t('form.container.alerts.completeFields'))
      return
    }

    try {
      // Convert form data to API format
      const updateData = {
        title: serviceToUpdate.title,
        description: serviceToUpdate.description,
        category_id: getCategoryIdFromSlug(serviceToUpdate.categoryId),
        service_item_id: serviceToUpdate.serviceItemId,
        sub_service_id: serviceToUpdate.subServiceId,
        base_price: serviceToUpdate.price || 0,
        currency: serviceToUpdate.currency,
        status: 'active' as const
      }

      await updateService(editingServiceId, updateData)
      
      alert(t('form.container.alerts.serviceUpdated'))
      
      // Complete onboarding step if updating first service
      await completeCurrentStep({
        showContinuePrompt: true,
        autoRedirect: false
      })
      
      clearServices() // Clear the form
      navigate('/services') // Redirect back to services list
    } catch (err) {
      console.error('Error updating service:', err)
      alert(t('form.container.alerts.updateError'))
    }
  }

  return (
    <div className="max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">
              {editMode ? t('form.container.title.edit') : t('form.container.title.create')}
            </h2>
            <p className="text-gray-600 mt-1">
              {editMode 
                ? t('form.container.description.edit') 
                : t('form.container.description.create', { completed: completedServices.length, total: totalServices })
              }
            </p>
          </div>
          
          <div className="flex items-center space-x-3">
            {/* Create/Update Services Button */}
            {completedServices.length > 0 && (
              <button
                onClick={editMode ? handleUpdateService : handleCreateServices}
                disabled={isCreating}
                className={`px-4 py-2 rounded-md font-medium transition-colors ${
                  isCreating
                    ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                    : editMode 
                      ? 'bg-blue-600 text-white hover:bg-blue-700'
                      : 'bg-green-600 text-white hover:bg-green-700'
                }`}
              >
                {isCreating ? (
                  <span className="flex items-center">
                    <svg className="animate-spin -ml-1 mr-2 h-4 w-4" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    {editMode ? t('form.container.buttons.updating') : t('form.container.buttons.creating')}
                  </span>
                ) : editMode ? (
                  t('form.container.buttons.updateService')
                ) : (
                  t('form.container.buttons.createServices', { count: completedServices.length })
                )}
              </button>
            )}

            {/* Progress indicator */}
            {totalServices > 0 && (
              <div className="flex items-center space-x-2">
                <div className="w-32 bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-violet-600 h-2 rounded-full transition-all duration-300"
                    style={{ width: `${(completedServices.length / totalServices) * 100}%` }}
                  ></div>
                </div>
                <span className="text-sm text-gray-600">
                  {Math.round((completedServices.length / totalServices) * 100)}%
                </span>
              </div>
            )}

            {/* Preview toggle */}
            {services.length > 0 && (
              <button
                onClick={() => setPreviewMode(!previewMode)}
                className={`px-4 py-2 rounded-md font-medium transition-colors ${
                  previewMode
                    ? 'bg-violet-600 text-white hover:bg-violet-700'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {previewMode ? t('form.container.buttons.editServices') : t('form.container.buttons.preview')}
              </button>
            )}

            {/* Defaults button */}
            {services.length > 1 && !previewMode && (
              <DefaultsModal />
            )}
          </div>
        </div>

        {/* Error Display */}
        {error && (
          <div className="mt-4 bg-red-50 border border-red-200 rounded-md p-4">
            <div className="flex">
              <div className="flex-shrink-0">
                <svg className="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                </svg>
              </div>
              <div className="ml-3">
                <h3 className="text-sm font-medium text-red-800">{t('form.container.errors.title')}</h3>
                <div className="mt-2 text-sm text-red-700">
                  <p>{error}</p>
                </div>
                <div className="mt-4">
                  <div className="flex space-x-2">
                    <button
                      onClick={clearError}
                      className="bg-red-100 px-2 py-1 rounded-md text-red-800 hover:bg-red-200 text-sm"
                    >
                      {t('form.container.buttons.closeError')}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Content */}
      <div className={previewMode ? 'grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6' : 'space-y-6'}>
        {/* Service Cards or Previews */}
        {services.map((service, index) => (
          <div key={service.id}>
            {previewMode ? (
              <ServiceListCard service={service} />
            ) : (
              <ServiceCard service={service} index={index} />
            )}
          </div>
        ))}

        {/* Add Service Template Selector */}
        {!previewMode && !editMode && (
          <TemplateSelector />
        )}
      </div>

      {/* Empty State */}
      {services.length === 0 && (
        <div className="text-center py-12">
          <div className="w-24 h-24 bg-violet-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-12 h-12 text-violet-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a1 1 0 011-1h1a1 1 0 011 1v1m-4 0h4m6 0V5a1 1 0 011-1h1a1 1 0 011 1v1m-4 0h4" />
            </svg>
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">{t('form.container.empty.title')}</h3>
          <p className="text-gray-500 max-w-md mx-auto">
            {t('form.container.empty.description')}
          </p>
        </div>
      )}

      {/* Preview Mode Notice */}
      {previewMode && services.length > 0 && (
        <div className="mt-8">
          <InfoCallout title={t('form.container.preview.title')} text={t('form.container.preview.description')} />
        </div>
      )}
    </div>
  )
}

export default ServiceFormContainer
