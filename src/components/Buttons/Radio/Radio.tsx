import cn from 'classnames'
import styles from './styles'

interface RadioButtonProps {
  label: string
  checked?: boolean
  className?: string
  onChange?: (value: boolean) => void
}

const RadioButton: React.FC<RadioButtonProps> = ({
  label,
  checked = false,
  onChange,
  className
}) => {
  return (
    <button
      onClick={() => onChange && onChange(!checked)}
      className={cn(styles, { selected: checked }, className)}
      type="button"
    >
      <div className={cn('custom-radio')}>
        <div className="radio-dot" />
      </div>
      <span className="text-left text-base font-medium">{label}</span>
    </button>
  )
}

export default RadioButton
