import cn from 'classnames'

interface SpinnerProps {
  size?: 'sm' | 'md' | 'lg'
  className?: string
}

const Spinner: React.FC<SpinnerProps> = ({ size = 'md', className }) => {
  const sizeClasses = {
    sm: 'h-4 w-4',
    md: 'h-12 w-12', 
    lg: 'h-16 w-16'
  }
  
  return (
    <div 
      className={cn(
        'animate-spin rounded-full border-t-2 border-b-2 border-main-500',
        sizeClasses[size],
        className
      )} 
    />
  )
}

export default Spinner
