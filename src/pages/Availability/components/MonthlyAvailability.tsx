import React, { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Buttons, Inputs } from '@/components'

type ServiceType = 'Virtuales' | 'Presenciales' | 'Ambos'

export interface ServiceAvailability {
  id: string
  name: string
  color: string
  available: boolean
  type: ServiceType
}

interface MonthlyAvailabilityProps {
  initialServices: ServiceAvailability[]
}

const MonthlyAvailability: React.FC<MonthlyAvailabilityProps> = ({ initialServices }) => {
  const { t } = useTranslation('availability')
  const [services, setServices] = useState(initialServices)

  const toggleAvailability = (id: string) => {
    setServices((prev) =>
      prev.map((s) => (s.id === id ? { ...s, available: !s.available } : s))
    )
  }

  const updateType = (id: string, type: ServiceType) => {
    setServices((prev) => prev.map((s) => (s.id === id ? { ...s, type } : s)))
  }

  return (
    <div className="mt-6 w-full">
      <h2 className="text-lg font-semibold text-gray-800">
        {t('monthlyAvailability.title')}
      </h2>
      <p className="text-sm text-gray-500 mb-4">
        {t('monthlyAvailability.description')}
      </p>

      <div className="w-full border border-gray-200 rounded-lg overflow-hidden">
        <div className="grid grid-cols-5 bg-gray-100 text-sm font-medium text-gray-600 px-4 py-2">
          <div>{t('monthlyAvailability.service')}</div>
          <div>{t('monthlyAvailability.availability')}</div>
          <div>{t('monthlyAvailability.location')}</div>
          <div>{t('monthlyAvailability.serviceType')}</div>
          <div>{t('monthlyAvailability.availableDates')}</div>
        </div>

        {services.map((service) => (
          <div
            key={service.id}
            className="grid grid-cols-5 items-center px-4 py-3 border-t border-gray-100 text-sm"
          >
            <div className="flex items-center gap-2">
              <span
                className="inline-block w-2.5 h-2.5 rounded-full"
                style={{ backgroundColor: service.color }}
              />
              <span>{service.name}</span>
            </div>

            <div>
              <Buttons.ToggleButton
                defaultChecked={service.available}
                onChange={() => toggleAvailability(service.id)}
              />
            </div>

            <div>
              <Buttons.SmallButton variant="outline">
                {t('monthlyAvailability.locate')}
              </Buttons.SmallButton>
            </div>

            <div className="w-36">
              <Inputs.SmallSelect
                value={service.type}
                onChange={(val) => updateType(service.id, val as ServiceType)}
                options={[
                  { label: t('monthlyAvailability.types.virtual'), value: 'Virtuales' },
                  { label: t('monthlyAvailability.types.onSite'), value: 'Presenciales' },
                  { label: t('monthlyAvailability.types.both'), value: 'Ambos' }
                ]}
              />
            </div>

            <div>
              <Buttons.SmallButton variant="outline">
                {t('monthlyAvailability.defineDates')}
              </Buttons.SmallButton>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default MonthlyAvailability
