import cn from 'classnames'
import AddIcon from '@assets/icons/add.svg?react'

const InfoIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg width="18" height="18" viewBox="0 0 22 22" fill="none" {...props}>
    <circle cx="11" cy="11" r="11" fill="#B197FC" />
    <text x="11" y="16" textAnchor="middle" fontSize="12" fill="#fff" fontWeight="bold" fontFamily="Arial">i</text>
  </svg>
)

interface AddButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  selected?: boolean;
  onInfoClick?: (e: React.MouseEvent) => void;
  showInfo?: boolean;
}

const AddButton: React.FC<AddButtonProps> = ({
  children,
  className = '',
  selected = false,
  onInfoClick,
  showInfo = true,
  ...rest
}) => (
  <button
    className={cn(
      'flex items-center justify-between min-w-[0] px-4 py-2 rounded-full border-2 transition text-base',
      selected
        ? 'bg-[#F4EEFF] border-[#E5DBFF] text-[#7B2FF2]'
        : 'bg-white border-[#E5DBFF] text-[#7B2FF2] hover:bg-[#F4EEFF]',
      className
    )}
    style={{ height: 48, maxWidth: 260 }}
    {...rest}
  >
    <span className="flex items-center gap-2">
      <AddIcon className="font-bold" style={{ width: 22, height: 22 }} />
      {children}
    </span>
    {showInfo && (
      <span
        className="ml-2 cursor-pointer"
        onClick={onInfoClick}
        tabIndex={-1}
        role="button"
        style={{ display: 'flex', alignItems: 'center' }}
      >
        <InfoIcon />
      </span>
    )}
  </button>
)

export default AddButton
