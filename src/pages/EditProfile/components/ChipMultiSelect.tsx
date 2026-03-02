import React, { useState, useRef, useEffect } from 'react'
import cn from 'classnames'
import { SelectOption } from '@/types'
import inputStyles from '@/components/Inputs/styles'
import ChevronDownArrow from '@assets/icons/chevron-down-arrow.svg?react'

interface ChipMultiSelectProps {
  label: string
  selectedValues: (string | number)[]
  options: SelectOption[]
  onChange: (values: (string | number)[]) => void
  searchPlaceholder?: string
}

const ChipMultiSelect: React.FC<ChipMultiSelectProps> = ({
  label,
  selectedValues,
  options,
  onChange,
  searchPlaceholder = 'Buscar...',
}) => {
  const [isOpen, setIsOpen] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setSearchTerm('')
        setIsOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const availableOptions = options
    .filter(o => !selectedValues.includes(o.value))
    .filter(o => o.label.toLowerCase().includes(searchTerm.toLowerCase()))

  const addValue = (option: SelectOption) => {
    if (!selectedValues.includes(option.value)) {
      onChange([...selectedValues, option.value])
    }
  }

  const removeValue = (value: string | number) => {
    onChange(selectedValues.filter(v => v !== value))
  }

  const resolveLabel = (value: string | number): string => {
    const found = options.find(o => o.value === value)
    return found?.label || String(value)
  }

  return (
    <div ref={containerRef} className={cn(inputStyles, 'select')}>
      <div
        className={cn('input-wrapper', 'select-header', { 'is-open': isOpen })}
        onClick={() => setIsOpen(!isOpen)}
        style={{ height: 'auto', minHeight: 55 }}
      >
        <div className="selected-value pt-2 flex flex-wrap gap-1">
          {selectedValues.map(val => (
            <span
              key={val}
              className="inline-flex items-center gap-1.5 pl-2.5 pr-1 py-0.5 text-xs rounded-full bg-gray-100 text-gray-700 border border-gray-200"
            >
              {resolveLabel(val)}
              <button
                onClick={(e) => { e.stopPropagation(); removeValue(val) }}
                className="flex items-center justify-center w-[18px] h-[18px] rounded-full bg-gray-300 text-gray-600 hover:bg-gray-400 hover:text-gray-700 text-xs leading-[0]"
              >
                &times;
              </button>
            </span>
          ))}
        </div>
        <label
          className={cn('input-label', {
            'exist-selected-value': selectedValues.length > 0
          })}
        >
          {label}
        </label>
        <ChevronDownArrow className={cn('select-arrow', { 'is-open': isOpen })} />
      </div>

      {isOpen && (
        <div className="select-dropdown">
          <div className="search-container">
            <input
              type="text"
              className="search-input"
              placeholder={searchPlaceholder}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              onClick={(e) => e.stopPropagation()}
            />
          </div>
          <div className="options-container">
            {availableOptions.map((option) => (
              <div
                key={option.value}
                className="option"
                onClick={(e) => {
                  e.stopPropagation()
                  addValue(option)
                }}
              >
                {option.label}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default ChipMultiSelect
