import React from 'react'

interface IconProps {
  className?: string
  size?: number | string
  color?: string
}

export const BuildingIcon: React.FC<IconProps> = ({ 
  className = '', 
  size = 16, 
  color = 'currentColor' 
}) => {
  return (
    <svg 
      width={size} 
      height={size} 
      fill={color} 
      viewBox="0 0 24 24" 
      className={className}
    >
      <path d="M6 22h12c.55 0 1-.45 1-1V4c0-1.1-.9-2-2-2H7c-1.1 0-2 .9-2 2v17c0 .55.45 1 1 1M7 4h10v16H7z"></path>
      <path d="M9 6h2v2H9zM13 6h2v2h-2zM9 10h2v2H9zM13 10.03h2V12h-2zM9 14h2v2H9zM13 14h2v2h-2z"></path>
    </svg>
  )
}

export const LaptopIcon: React.FC<IconProps> = ({ 
  className = '', 
  size = 16, 
  color = 'currentColor' 
}) => {
  return (
    <svg 
      width={size} 
      height={size} 
      fill={color} 
      viewBox="0 0 24 24" 
      className={className}
    >
      <path d="M21 17V6c0-1.1-.9-2-2-2H5c-1.1 0-2 .9-2 2v11c0 .37.11.7.28 1H2v2h20v-2h-1.28c.17-.3.28-.63.28-1M5 6h14v11-1H5z"></path>
    </svg>
  )
}
