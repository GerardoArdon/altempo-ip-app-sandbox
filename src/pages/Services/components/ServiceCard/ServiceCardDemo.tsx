import React from 'react'
import ServiceListCard from './ServiceListCard'
import { ServiceFormData } from '../../types/serviceTaxonomy.types'

/**
 * Example component showcasing the ServiceCard component
 * This demonstrates how to use the new ServiceCard with different service types
 */
const ServiceCardDemo: React.FC = () => {
  // Mock service data for demonstration
  const mockServices: ServiceFormData[] = [
    {
      id: 'service-1',
      title: 'Full Band for Events',
      description: 'We offer an unforgettable musical experience for your event. Our repertoire ranges from rock classics to the latest pop hits.',
      categoryId: 'eventos-ambientacion',
      serviceItemId: 'presentaciones-vivo-ambientacion-produccion-corporativa-grupos-especializados',
      subServiceId: 'banda-rock',
      price: 150000,
      currency: 'COP',
      isCompleted: true,
      isActive: true,
      attributes: {},
      createdAt: new Date().toISOString()
    },
    {
      id: 'service-2',
      title: 'Personalized Piano Lessons',
      description: 'Learn piano from scratch or perfect your technique with personalized lessons adapted to your level and musical goals.',
      categoryId: 'aprendizaje',
      serviceItemId: 'desarrollo-aprendizaje-instrumentos-canto',
      subServiceId: 'instrumento-musical',
      pricingIntervals: [
        {
          id: 'hour-1',
          duration: 1,
          unit: 'hours',
          price: 80000,
          isBase: true
        }
      ],
      currency: 'COP',
      isCompleted: true,
      isActive: true,
      attributes: {},
      createdAt: new Date().toISOString()
    },
    {
      id: 'service-3',
      title: 'Digital Music Promotion',
      description: 'Boost your musical career with digital marketing strategies specialized in the music industry.',
      categoryId: 'marketing-musical',
      serviceItemId: 'marketing-digital',
      subServiceId: 'redes-sociales',
      price: 200000,
      currency: 'COP',
      isCompleted: false,
      isActive: true,
      attributes: {},
      createdAt: new Date().toISOString()
    },
    {
      id: 'service-4',
      title: 'Individual Music Therapy',
      description: 'Personalized music therapy sessions for emotional well-being and personal development through music.',
      categoryId: 'musicoterapia',
      serviceItemId: 'musicoterapia-clinica',
      subServiceId: 'terapia-individual',
      pricingIntervals: [
        {
          id: 'session-1',
          duration: 45,
          unit: 'minutes',
          price: 120000,
          isBase: true
        }
      ],
      currency: 'COP',
      isCompleted: true,
      isActive: true,
      attributes: {},
      createdAt: new Date().toISOString()
    }
  ]
  const handleViewMore = (service: ServiceFormData) => {
    console.log('View more clicked for service:', service)
  }

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Service Catalog</h1>
        
        {/* Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {mockServices.map((service) => (
            <ServiceListCard
              key={service.id}
              service={service}
              onViewMore={handleViewMore}
              showActions={true}
            />
          ))}
        </div>

        {/* Usage Examples */}
        <div className="mt-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Design Variations</h2>
          
          {/* Without actions */}
          <div className="mb-8">
            <h3 className="text-lg font-semibold text-gray-700 mb-4">Without action buttons</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <ServiceListCard
                service={mockServices[0]}
                showActions={false}
              />
            </div>
          </div>

          {/* Custom styling */}
          <div className="mb-8">
            <h3 className="text-lg font-semibold text-gray-700 mb-4">With custom styles</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <ServiceListCard
                service={mockServices[1]}
                onViewMore={handleViewMore}
                className="border-l-4 border-l-purple-500"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ServiceCardDemo
