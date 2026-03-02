import { useState } from 'react'
import classNames from 'classnames'
import { Buttons } from '@/components'

interface ServiceOption {
  id: string
  label: string
}

interface ServiceSelectorProps {
  options: ServiceOption[]
  onSelect?: (id: string) => void
  onSubmit?: () => void
  onCancel?: () => void
  defaultSelected?: string
}

const ServiceSelector = ({
  options,
  onSelect,
  onSubmit,
  onCancel,
  defaultSelected
}: ServiceSelectorProps) => {
  const [selected, setSelected] = useState<string | null>(
    defaultSelected || null
  )

  const handleSelect = (id: string) => {
    setSelected(id)
    onSelect?.(id)
  }

  return (
    <div>
      <div className="w-full p-4 border border-gray-200 rounded-xl">
        <div className="mb-4">
          <h3 className="text-sm font-semibold text-gray-700">
            Selecciona un servicio
          </h3>
          <p className="text-sm text-gray-400 mt-1">
            Selecciona el servicio que desees agregar a tu perfil
          </p>
        </div>

        <div className="flex flex-wrap gap-4">
          {options.map((option) => (
            <button
              key={option.id}
              onClick={() => handleSelect(option.id)}
              className={classNames(
                'flex items-center gap-4 border rounded-xl px-6 py-4 text-sm transition-colors w-[345px] h-18 text-left',
                {
                  'border-gray-300 text-gray-700 hover:border-gray-400':
                    selected !== option.id,
                  'border-teal-500 bg-teal-50 text-teal-600':
                    selected === option.id
                }
              )}
            >
              <span className="text-4xl font-normal leading-none mr-1">+</span>
              <span className="font-medium text-sm leading-tight">
                {option.label}
              </span>
            </button>
          ))}
        </div>
      </div>

      <div className="mt-12 flex justify-end gap-4">
        <Buttons.SmallButton type="button" onClick={onCancel}>
          <span className="paragraph-base">cancelar</span>
        </Buttons.SmallButton>
        <Buttons.DefaultButton
          className="submit-button-b"
          type="button"
          onClick={onSubmit}
        >
          <span className="paragraph-base">Enviar solicitud</span>
        </Buttons.DefaultButton>
      </div>
    </div>
  )
}

export default ServiceSelector
