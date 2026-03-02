import React, { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { ServiceTemplate } from '../../types/serviceTaxonomy.types'
import { useServiceFormStore } from '../../store/useServiceFormStore'
import { getServiceTemplates } from '../../data/serviceTemplatesV2'

const TemplateSelector: React.FC = () => {
  const { t } = useTranslation('services')
  const [isOpen, setIsOpen] = useState(false)
  const { addService } = useServiceFormStore()
  
  const serviceTemplates = getServiceTemplates(t)

  const handleSelectTemplate = (template: ServiceTemplate) => {
    addService(template)
    setIsOpen(false)
  }

  const handleCreateBlank = () => {
    addService()
    setIsOpen(false)
  }

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="w-full p-6 border-2 border-dashed border-gray-300 rounded-lg hover:border-violet-500 hover:bg-violet-50 transition-colors group"
      >
        <div className="flex flex-col items-center">
          <div className="w-12 h-12 bg-violet-100 rounded-full flex items-center justify-center group-hover:bg-violet-200 transition-colors mb-3">
            <svg className="w-6 h-6 text-violet-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
            </svg>
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-1">{t('templateSelector.addNewService')}</h3>
          <p className="text-sm text-gray-500">{t('templateSelector.chooseTemplateOrStartFromScratch')}</p>
        </div>
      </button>
    )
  }

  return (
    <div className="border-2 border-dashed border-violet-300 rounded-lg p-6 bg-violet-50">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-medium text-gray-900">{t('templateSelector.chooseStartingPoint')}</h3>
        <button
          onClick={() => setIsOpen(false)}
          className="p-1 text-gray-400 hover:text-gray-600"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      {/* Blank Service Option */}
      <div className="mb-4">
        <button
          onClick={handleCreateBlank}
          className="w-full p-4 border border-gray-200 rounded-lg hover:border-violet-500 hover:bg-white transition-colors text-left"
        >
          <div className="flex items-center">
            <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center mr-3">
              <svg className="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
              </svg>
            </div>
            <div>
              <h4 className="font-medium text-gray-900">{t('templateSelector.startFromScratch')}</h4>
              <p className="text-sm text-gray-500">{t('templateSelector.createCustomService')}</p>
            </div>
          </div>
        </button>
      </div>

      {/* Template Options */}
      <div className="space-y-3">
        <h4 className="text-sm font-medium text-gray-700 mb-2">{t('templateSelector.orChooseTemplate')}</h4>
        {serviceTemplates.map((template: ServiceTemplate) => (
          <button
            key={template.id}
            onClick={() => handleSelectTemplate(template)}
            className="w-full p-4 border border-gray-200 rounded-lg hover:border-violet-500 hover:bg-white transition-colors text-left"
          >
            <div className="flex items-start">
              <div className="w-8 h-8 bg-violet-100 rounded-full flex items-center justify-center mr-3 mt-0.5">
                <span className="text-sm">
                  {template.categoryId === 'aprendizaje' ? '🎓' :
                   template.categoryId === 'eventos-ambientacion' ? '�' :
                   template.categoryId === 'marketing-musical' ? '📢' : '🎵'}
                </span>
              </div>
              <div className="flex-1">
                <h4 className="font-medium text-gray-900">{template.name}</h4>
                <p className="text-sm text-gray-500 mt-1">{template.description}</p>
                <div className="flex items-center mt-2">
                  <span className="inline-flex items-center px-2 py-1 rounded-full text-xs bg-violet-100 text-violet-800">
                    {t(`taxonomy.categories.${template.categoryId}`)}
                  </span>
                  {template.defaultData.price && (
                    <span className="ml-2 text-sm text-gray-600">
                      ${template.defaultData.price} {template.defaultData.currency}
                    </span>
                  )}
                </div>
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  )
}

export default TemplateSelector
