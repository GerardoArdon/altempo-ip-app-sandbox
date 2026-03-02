import { useState, useEffect, memo } from 'react'
import cn from 'classnames'
import { LazyLoadImage } from 'react-lazy-load-image-component'
import 'react-lazy-load-image-component/src/effects/blur.css'
import styles from './styles'

interface OptimizedImageProps
  extends React.ImgHTMLAttributes<HTMLImageElement> {
  blur?: boolean
  priority?: boolean
}

const OptimizedImage: React.FC<OptimizedImageProps> = memo(
  ({
    src,
    alt,
    width,
    height,
    className = '',
    priority = false,
    onLoad: providedOnLoad,
    onError: providedOnError,
    style: providedStyle,
    blur,
    ...restProps
  }) => {
    const [imageState, setImageState] = useState({
      isLoading: true,
      isError: false
    })

    useEffect(() => {
      if (!priority || !src) return

      const link = document.createElement('link')
      link.rel = 'preload'
      link.as = 'image'
      link.href = src
      document.head.appendChild(link)

      return () => {
        document.head.removeChild(link)
      }
    }, [src, priority])

    const handleLoad = (
      event: React.SyntheticEvent<HTMLImageElement, Event>
    ) => {
      setImageState((prev) => ({ ...prev, isLoading: false }))
      providedOnLoad?.(event)
    }

    const handleError = (
      event: React.SyntheticEvent<HTMLImageElement, Event>
    ) => {
      setImageState({ isLoading: false, isError: true })
      providedOnError?.(event)
    }

    return (
      <div className={cn(styles, '', className)}>
        <LazyLoadImage
          effect={blur ? 'blur' : undefined}
          {...restProps}
          src={src}
          alt={alt}
          width={width}
          height={height}
          onLoad={handleLoad}
          onError={handleError}
          className={cn(
            'image',
            {
              'is-loading': imageState.isLoading,
              'is-error': imageState.isError
            },
            className
          )}
          loading={priority ? 'eager' : 'lazy'}
          style={providedStyle}
        />
        {imageState.isError && (
          <div className="error-message">
            <span>Error al cargar la imagen</span>
          </div>
        )}
      </div>
    )
  }
)

OptimizedImage.displayName = 'OptimizedImage'

export default OptimizedImage
