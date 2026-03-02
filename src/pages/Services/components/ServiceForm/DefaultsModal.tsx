import React, { useState } from 'react'
import { useServiceFormStore } from '../../store/useServiceFormStore'
import { currencies, defaultAvailability } from '../../data/serviceTemplates'

const DefaultsModal: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false)
  const { services, applyDefaults } = useServiceFormStore()
  
  const [defaults, setDefaults] = useState({
    currency: 'USD',
    availability: defaultAvailability,
    cancellationPolicy: 'Se requiere aviso de 24 horas para cancelaciones'
  })

  const handleApplyDefaults = () => {
    applyDefaults(defaults)
    setIsOpen(false)
  }

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="px-4 py-2 bg-gray-100 text-gray-700 rounded-md hover:bg-gray-200 transition-colors font-medium"
      >
        Aplicar Configuración Predeterminada
      </button>
    )
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full m-4 max-h-[90vh] overflow-y-auto">
        <div className="px-6 py-4 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-medium text-gray-900">Aplicar Configuración Predeterminada</h3>
            <button
              onClick={() => setIsOpen(false)}
              className="text-gray-400 hover:text-gray-600"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          <p className="text-sm text-gray-500 mt-1">
            Establece valores comunes que se aplicarán a los {services.length} servicios
          </p>
        </div>

        <div className="px-6 py-4 space-y-6">
          {/* Currency */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Moneda Predeterminada
            </label>
            <select
              value={defaults.currency}
              onChange={(e) => setDefaults({ ...defaults, currency: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-violet-500 focus:border-violet-500"
            >
              {currencies.map((currency) => (
                <option key={currency.value} value={currency.value}>
                  {currency.label}
                </option>
              ))}
            </select>
          </div>

          {/* Cancellation Policy */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Política de Cancelación Predeterminada
            </label>
            <textarea
              value={defaults.cancellationPolicy}
              onChange={(e) => setDefaults({ ...defaults, cancellationPolicy: e.target.value })}
              rows={3}
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-violet-500 focus:border-violet-500"
            />
          </div>

          {/* Quick Availability Presets */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">
              Configuración de Disponibilidad Predeterminada
            </label>
            <div className="space-y-2">
              <button
                onClick={() => setDefaults({
                  ...defaults,
                  availability: {
                    ...defaultAvailability,
                    schedule: defaultAvailability.schedule.map((slot, index) => ({
                      ...slot,
                      available: index < 5 // Monday to Friday
                    }))
                  }
                })}
                className="w-full text-left p-3 border border-gray-200 rounded-md hover:border-violet-500 hover:bg-violet-50 transition-colors"
              >
                <div className="font-medium">Solo Días de Semana</div>
                <div className="text-sm text-gray-500">Lunes - Viernes, 9 AM - 5 PM</div>
              </button>
              
              <button
                onClick={() => setDefaults({
                  ...defaults,
                  availability: {
                    ...defaultAvailability,
                    schedule: defaultAvailability.schedule.map(slot => ({
                      ...slot,
                      available: true
                    }))
                  }
                })}
                className="w-full text-left p-3 border border-gray-200 rounded-md hover:border-violet-500 hover:bg-violet-50 transition-colors"
              >
                <div className="font-medium">Semana Completa</div>
                <div className="text-sm text-gray-500">Lunes - Domingo, horarios flexibles</div>
              </button>
              
              <button
                onClick={() => setDefaults({
                  ...defaults,
                  availability: {
                    ...defaultAvailability,
                    schedule: defaultAvailability.schedule.map((slot, index) => ({
                      ...slot,
                      available: index >= 5, // Saturday and Sunday
                      startTime: '10:00',
                      endTime: '18:00'
                    }))
                  }
                })}
                className="w-full text-left p-3 border border-gray-200 rounded-md hover:border-violet-500 hover:bg-violet-50 transition-colors"
              >
                <div className="font-medium">Solo Fines de Semana</div>
                <div className="text-sm text-gray-500">Sábado - Domingo, 10 AM - 6 PM</div>
              </button>
            </div>
          </div>
        </div>

        <div className="px-6 py-4 border-t border-gray-200 flex justify-end space-x-3">
          <button
            onClick={() => setIsOpen(false)}
            className="px-4 py-2 text-gray-700 border border-gray-300 rounded-md hover:bg-gray-50 transition-colors"
          >
            Cancelar
          </button>
          <button
            onClick={handleApplyDefaults}
            className="px-4 py-2 bg-violet-600 text-white rounded-md hover:bg-violet-700 transition-colors"
          >
            Aplicar a Todos los Servicios
          </button>
        </div>
      </div>
    </div>
  )
}

export default DefaultsModal
