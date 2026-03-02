import React from 'react'
import cn from 'classnames'

interface NotificationBadgeProps {
  count: number
  onClick?: () => void
  className?: string
  children?: React.ReactNode
}

const NotificationBadge: React.FC<NotificationBadgeProps> = ({
  count,
  onClick,
  className,
  children
}) => {
  return (
    <div 
      className={cn('relative inline-block cursor-pointer', className)}
      onClick={onClick}
    >
      {children}
      {count > 0 && (
        <span className="absolute -top-2 -right-2 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-white transform translate-x-1/2 -translate-y-1/2 bg-red-600 rounded-full min-w-[20px] h-5">
          {count > 99 ? '99+' : count}
        </span>
      )}
    </div>
  )
}

export default NotificationBadge
