interface CheckboxButtonProps {
  id: string
  label?: string
  className?: string
  checked?: boolean
  disabled?: boolean
  onChange?: (checked: boolean) => void
}

const CheckboxButton: React.FC<CheckboxButtonProps> = ({
  id,
  label,
  className,
  checked = false,
  disabled = false,
  onChange
}) => {
  return (
    <label
      htmlFor={id}
      className={`flex space-x-2 cursor-pointer ${className}`}
    >
      <input
        id={id}
        type="checkbox"
        checked={checked}
        disabled={disabled}
        onChange={(e) => onChange && onChange(e.target.checked)}
        className="h-[24px] w-[24px] appearance-none border-2 border-gray-400 rounded-md 
    checked:bg-main-500 checked:border-main-200
    relative transition-all duration-200
    
    before:content-[''] before:absolute before:w-[6px] before:h-[12px] before:border-white before:border-r-2 before:border-b-2
    before:rotate-45 before:top-[10%] before:left-[35%] before:opacity-0 checked:before:opacity-100"
      />
      {label && (
        <span className={`text-black ${disabled ? 'opacity-50' : ''}`}>
          {label}
        </span>
      )}
    </label>
  )
}

export default CheckboxButton
