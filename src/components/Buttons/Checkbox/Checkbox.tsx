import classNames from 'classnames'
import { useEffect, useState } from 'react'

interface CheckboxProps {
  label?: string
  checked?: boolean
  onChange?: (checked: boolean) => void
}

const Checkbox: React.FC<CheckboxProps> = ({ label, checked, onChange }) => {
  const [isChecked, setIsChecked] = useState(checked)

  const handleChange = () => {
    const newChecked = !isChecked
    setIsChecked(newChecked)
    if (onChange) {
      onChange(newChecked)
    }
  }

  useEffect(() => {
    setIsChecked(checked)
  }, [checked])

  return (
    <label className="flex items-center gap-2 cursor-pointer">
      <input
        type="checkbox"
        className="hidden"
        checked={isChecked}
        onChange={handleChange}
      />
      <div
        className={classNames(
          'w-5 h-5 border-2 rounded-xl transition-all z-20 relative',
          {
            "bg-white border-secondary-500 before:content-[''] before:absolute before:top-[2px] before:left-[2px] before:w-[12px] before:h-[12px] before:bg-secondary-500 before:rounded-xl":
              isChecked,
            'border-gray-300 bg-white': !isChecked
          }
        )}
      />
      {label && <span className="text-gray-700">{label}</span>}
    </label>
  )
}

export default Checkbox
