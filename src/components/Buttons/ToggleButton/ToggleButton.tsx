import React, { useState } from 'react'
import cn from 'classnames'

type ToggleProps = {
  checked?: boolean
  defaultChecked?: boolean
  onChange?: (checked: boolean) => void
  disabled?: boolean
  label?: string
  className?: string
}

const ToggleButton: React.FC<ToggleProps> = ({
  checked,
  defaultChecked = false,
  onChange,
  disabled = false,
  label,
  className
}) => {
  const [internalChecked, setInternalChecked] = useState(defaultChecked)

  const isControlled = typeof checked === 'boolean'
  const isChecked = isControlled ? checked : internalChecked

  const handleToggle = () => {
    if (disabled) return
    if (!isControlled) {
      setInternalChecked((prev) => !prev)
    }
    onChange?.(!isChecked)
  }

  return (
    <div
      className={cn(
        'flex items-center gap-2',
        disabled && 'opacity-50 cursor-not-allowed',
        className
      )}
    >
      {label && <span className="text-sm">{label}</span>}
      <button
        type="button"
        role="switch"
        aria-checked={isChecked}
        onClick={handleToggle}
        className={cn(
          'relative w-11 h-6 transition rounded-full p-[2px]',
          isChecked ? 'bg-main-500' : 'bg-gray-300',
          'focus:outline-none focus:ring-2 focus:ring-offset-2'
        )}
      >
        <span
          className={cn(
            'inline-block h-5 w-5 rounded-full bg-white transform transition-transform',
            isChecked ? 'translate-x-[0.6rem]' : 'translate-x-[-0.6rem]'
          )}
        />
      </button>
    </div>
  )
}

export default ToggleButton
