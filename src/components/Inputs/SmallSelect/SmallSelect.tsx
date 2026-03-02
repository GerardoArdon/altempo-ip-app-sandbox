import React, { useState, useRef, useEffect } from 'react'
import cn from 'classnames'

import ChevronDownArrow from '@assets/icons/chevron-down-arrow.svg?react'
interface Option {
  label: string
  value: string
}

interface SmallSelectProps {
  value: string
  options: Option[]
  onChange: (value: string) => void
  className?: string
}

const SmallSelect: React.FC<SmallSelectProps> = ({
  value,
  options,
  onChange,
  className
}) => {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (ref.current && !ref.current.contains(event.target as Node)) {
        setOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const selected = options.find((o) => o.value === value)

  return (
    <div
      ref={ref}
      className={cn('relative text-sm font-semibold text-gray-700', className)}
    >
      <button
        onClick={() => setOpen(!open)}
        className={cn(
          'flex items-center justify-between gap-2 w-full px-3 py-1 border border-gray-700 rounded-full bg-white hover:bg-gray-50 transition'
        )}
      >
        <span>{selected?.label || 'Seleccionar'}</span>
        <ChevronDownArrow
          className={cn('select-arrow', { 'is-open': open })}
        />
      </button>

      {open && (
        <div className="absolute z-10 mt-1 w-full bg-white border border-gray-200 rounded-md shadow-sm max-h-40 overflow-auto">
          {options.map((option) => (
            <div
              key={option.value}
              onClick={() => {
                onChange(option.value)
                setOpen(false)
              }}
              className={cn(
                'cursor-pointer px-3 py-2 hover:bg-gray-100 transition',
                option.value === value && 'bg-gray-100 font-semibold'
              )}
            >
              {option.label}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default SmallSelect
