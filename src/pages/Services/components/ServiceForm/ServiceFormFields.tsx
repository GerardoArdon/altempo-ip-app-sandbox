import React from 'react'
import { ServiceFormData } from '../../types/serviceForm.types'
import { useServiceFormStore } from '../../store/useServiceFormStore'
import CommonFields from './fields/CommonFields'
import TeachingFields from './fields/TeachingFields'
import RecordingFields from './fields/RecordingFields'
import PerformanceFields from './fields/PerformanceFields'

interface ServiceFormFieldsProps {
  service: ServiceFormData
}

const ServiceFormFields: React.FC<ServiceFormFieldsProps> = ({ service }) => {
  const { updateService } = useServiceFormStore()

  const handleUpdate = (updates: Partial<ServiceFormData>) => {
    updateService(service.id, updates)
  }

  const renderServiceSpecificFields = () => {
    switch (service.type) {
      case 'teaching':
        return <TeachingFields service={service} onUpdate={handleUpdate} />
      case 'recording':
        return <RecordingFields service={service} onUpdate={handleUpdate} />
      case 'performance':
        return <PerformanceFields service={service} onUpdate={handleUpdate} />
      default:
        return null
    }
  }

  return (
    <div className="space-y-8">
      {/* Common Fields */}
      <CommonFields service={service} onUpdate={handleUpdate} />
      
      {/* Service-Specific Fields */}
      {renderServiceSpecificFields()}
    </div>
  )
}

export default ServiceFormFields
