import { useState, useEffect } from 'react'
import cn from 'classnames'
import OptimizedImage from '../OptimizedImage'
import styles from './styles'

interface CarouselItem {
  image: string
  text: string // Single text property that can wrap naturally
  alt?: string // Optional alt text for accessibility
}

interface CarouselProps {
  items: CarouselItem[]
  isAutoPlaying?: boolean
}

const Carousel: React.FC<CarouselProps> = ({ items, isAutoPlaying = true }) => {
  const [currentSlide, setCurrentSlide] = useState(0)

  useEffect(() => {
    let interval: NodeJS.Timeout

    if (isAutoPlaying) {
      interval = setInterval(() => {
        setCurrentSlide((prev) => (prev + 1) % items.length)
      }, 5000)
    }

    return () => {
      if (interval) {
        clearInterval(interval)
      }
    }
  }, [isAutoPlaying, items.length])

  const goToSlide = (index: number) => {
    setCurrentSlide(index)
  }

  return (
    <div className={cn('carousel', styles)}>
      <div className="slides">
        {items.map((item, index) => (
          <div
            key={index}
            className={cn('slide-item', {
              active: index === currentSlide
            })}
          >
            <OptimizedImage
              className="slide-image"
              src={item.image}
              alt={item.alt || 'Carousel slide'}
              loading="lazy"
              blur
            />
            <div className="slide-description-container">
              <div className="bottom-gradient" />
              <div className="slide-description">
                <h2 className="heading-1">{item.text}</h2>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="indicators">
        {items.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={cn({ active: index === currentSlide })}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  )
}

export default Carousel
