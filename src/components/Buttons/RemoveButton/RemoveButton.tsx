import cn from 'classnames'

const MinusIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg width="22" height="22" viewBox="0 0 22 22" fill="none" {...props}>
    <path d="M5 11H17" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
  </svg>
)

interface RemoveButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  selected?: boolean;
  onInfoClick?: (e: React.MouseEvent) => void;
}

const RemoveButton: React.FC<RemoveButtonProps> = ({
  children,
  className = '',
  selected = false,
  onInfoClick,
  ...rest
}) => (
  <button
    className={cn(
      'flex items-center justify-between min-w-[0] px-4 py-2 rounded-full border-2 transition text-base',
      selected
        ? 'bg-red-50 border-red-200 text-red-600'
        : 'bg-white border-red-200 text-red-600 hover:bg-red-50',
      className
    )}
    style={{ height: 48, maxWidth: 260 }}
    {...rest}
  >
    <span className="flex items-center gap-2">
      <MinusIcon className="font-bold" />
      {children}
    </span>
    <span
      className="ml-2 cursor-pointer"
      onClick={onInfoClick}
      tabIndex={-1}
      role="button"
      style={{ display: 'flex', alignItems: 'center' }}
    >
    </span>
  </button>
)

export default RemoveButton
