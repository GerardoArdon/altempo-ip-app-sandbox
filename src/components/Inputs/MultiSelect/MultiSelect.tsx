import { useState, useRef, useEffect } from 'react'
import cn from 'classnames'
import { SelectOption, SelectProps } from '@/types'
import styles from '../styles'

import ChevronDownArrow from '@assets/icons/chevron-down-arrow.svg?react'
import { useTranslation } from 'react-i18next'

interface MultiSelectProps
  extends Omit<SelectProps, 'selectedValue' | 'onSelectChange'> {
  selectedValues: SelectOption[]
  onSelectChange?: (selected: SelectOption[]) => void
}

const MultiSelect: React.FC<MultiSelectProps> = ({
  label,
  helperText,
  error,
  options,
  selectedValues,
  className,
  optional = false,
  searchPlaceholder = 'Buscar...',
  closeOnSelect = false,
  onSelectChange
}) => {
  const [isOpen, setIsOpen] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const containerRef = useRef<HTMLDivElement>(null)

  const { t } = useTranslation('common');

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setSearchTerm('')
        setIsOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const filteredOptions = options.filter((option) =>
    option.label.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const isSelected = (value: string | number) =>
    selectedValues?.some((opt) => opt.value === value)

  const toggleSelect = (option: SelectOption) => {
    const alreadySelected = isSelected(option.value)
    let newValues

    if (alreadySelected) {
      newValues = selectedValues.filter((opt) => opt.value !== option.value)
    } else {
      newValues = [...selectedValues, option]
    }

    onSelectChange?.(newValues)
  }

  return (
    <div ref={containerRef} className={cn(styles, 'select', className)}>
      <div
        className={cn('input-wrapper', 'select-header', { 'is-open': isOpen })}
        onClick={() => setIsOpen(!isOpen)}
        style={{height: 'auto', minHeight: 55}}
      >
        <div className="selected-value pt-2 flex flex-wrap gap-1">
          {selectedValues?.length > 0 &&
            selectedValues.map((val) => (
              <span
                key={val.value}
                className="px-2 py-1 text-xs rounded bg-main-100 text-main-500"
              >
                {val.label}
              </span>
            ))}
        </div>
        <label
          className={cn('input-label', {
            'exist-selected-value': selectedValues?.length > 0
          })}
        >
          {label}
          {optional && <span className="optional-text">({t('common.optional').toLowerCase()})</span>}
        </label>
        <ChevronDownArrow
          className={cn('select-arrow', { 'is-open': isOpen })}
        />
      </div>

      {helperText && (
        <span className="helper-text paragraph-xs">{helperText}</span>
      )}
      {error && <span className="error-text paragraph-xs">{error}</span>}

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
            {filteredOptions.map((option) => (
              <div
                key={option.value}
                className={cn('option', {
                  'is-selected': isSelected(option.value)
                })}
                onClick={(e) => {
                  e.stopPropagation()
                  toggleSelect(option)

                  if (closeOnSelect) setIsOpen(false)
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

export default MultiSelect
