import React from 'react'
import cn from 'classnames'

interface SmallButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'default' | 'outline'
  className?: string
}

export const SmallButton: React.FC<SmallButtonProps> = ({
  children,
  variant = 'outline',
  className,
  ...props
}) => {
  return (
    <button
      type="button"
      className={cn(
        'text-sm px-3 py-1 rounded-full font-semibold transition-colors duration-200 border',
        {
          'text-gray-700 bg-white border-gray-700 hover:bg-gray-100': variant === 'outline',
          'text-gray-600 bg-white-700 hover:bg-gray-100': variant === 'default'
        },
        className
      )}
      {...props}
    >
      {children}
    </button>
  )
}

export default SmallButton
