import cn from 'classnames'
import OptimizedImage from '@/components/OptimizedImage'
import { Spinner } from '@/components'

import styles from './styles'

interface Props extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  title: string
  imageSrc: string
  imageAlt?: string
  isSelected?: boolean
  isLoading?: boolean
}

const NavCard: React.FC<Props> = ({
  className,
  isSelected,
  title,
  imageSrc,
  imageAlt,
  isLoading,
  ...rest
}) => {
  return (
    <button
      className={cn(
        styles,
        'card-button',
        { 'is-selected': isSelected, 'is-loading': isLoading },
        className
      )}
      disabled={isLoading}
      {...rest}
    >
      {isLoading && (
        <div className="loading-overlay">
          <Spinner />
        </div>
      )}
      <OptimizedImage
        className="card-image"
        src={imageSrc}
        alt={imageAlt}
        priority={true}
        blur={true}
        loading="lazy"
      />
      <div className="gradient-overlay" />
      <div className="title-container">
        <h2>{title}</h2>
      </div>
    </button>
  )
}

export default NavCard
