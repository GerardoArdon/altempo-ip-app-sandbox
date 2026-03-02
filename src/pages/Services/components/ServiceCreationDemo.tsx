import React from 'react'
import { useServiceCreation } from '../hooks/useServiceCreation'
import { useServiceFormStore } from '../store/useServiceFormStore'

const ServiceCreationDemo: React.FC = () => {
  const { services } = useServiceFormStore()
  const { isCreating, error, createServices, clearError } = useServiceCreation()

  const completedServices = services.filter(s => s.isCompleted)

  const handleCreateDemo = async () => {
    if (completedServices.length === 0) {
      alert('No hay servicios completados. Usa primero la interfaz de gestión para crear servicios.')
      return
    }

    try {
      await createServices()
      alert('¡Servicios creados exitosamente! Revisa la consola para ver los detalles.')
    } catch (err) {
      console.error('Error en demo:', err)
    }
  }

  return (
    <div className="max-w-2xl mx-auto p-6">
      <div className="bg-white shadow-lg rounded-lg p-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">
          🚀 Demo: Creación de Servicios
        </h2>
        
        <div className="bg-blue-50 border border-blue-200 rounded-md p-4 mb-6">
          <h3 className="text-blue-800 font-medium mb-2">Información del Estado</h3>
          <ul className="text-blue-700 text-sm space-y-1">
            <li>• Total de servicios en formulario: {services.length}</li>
            <li>• Servicios completados: {completedServices.length}</li>
            <li>• Estado de creación: {isCreating ? 'Creando...' : 'Listo'}</li>
          </ul>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 rounded-md p-4 mb-6">
            <div className="flex items-start">
              <div className="flex-shrink-0">
                <svg className="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                </svg>
              </div>
              <div className="ml-3">
                <h3 className="text-sm font-medium text-red-800">Error</h3>
                <p className="mt-1 text-sm text-red-700">{error}</p>
                <button
                  onClick={clearError}
                  className="mt-2 text-sm bg-red-100 text-red-800 px-3 py-1 rounded hover:bg-red-200"
                >
                  Cerrar
                </button>
              </div>
            </div>
          </div>
        )}

        <div className="space-y-4">
          <button
            onClick={handleCreateDemo}
            disabled={isCreating || completedServices.length === 0}
            className={`w-full py-3 px-4 rounded-md font-medium transition-colors ${
              isCreating || completedServices.length === 0
                ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                : 'bg-green-600 text-white hover:bg-green-700'
            }`}
          >
            {isCreating ? (
              <span className="flex items-center justify-center">
                <svg className="animate-spin -ml-1 mr-2 h-4 w-4" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Creando servicios...
              </span>
            ) : completedServices.length === 0 ? (
              'No hay servicios completados para crear'
            ) : (
              `Crear ${completedServices.length} servicio${completedServices.length === 1 ? '' : 's'} en API`
            )}
          </button>

          {completedServices.length > 0 && (
            <div className="bg-gray-50 rounded-md p-4">
              <h4 className="font-medium text-gray-900 mb-2">
                Servicios que serán creados:
              </h4>
              <ul className="text-sm text-gray-700 space-y-1">
                {completedServices.map((service) => (
                  <li key={service.id} className="flex items-center">
                    <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
                    {service.title || 'Sin título'}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <div className="mt-6 pt-4 border-t border-gray-200 text-sm text-gray-600">
          <p>
            <strong>Nota:</strong> Este demo utiliza la funcionalidad real de creación de servicios. 
            Los servicios se enviarán al endpoint <code className="bg-gray-100 px-1 rounded">POST /musician/projects/&#123;projectId&#125;/services</code> 
            con la estructura de datos que espera el backend.
          </p>
        </div>
      </div>
    </div>
  )
}

export default ServiceCreationDemo
