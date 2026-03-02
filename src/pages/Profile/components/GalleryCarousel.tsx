import React, { useState, useRef } from 'react'
import { OptimizedImage } from '@/components'
import { GalleryItem } from '@/types/musicProject.model'

interface GalleryCarouselProps {
  gallery: GalleryItem[]
  onImageClick?: (imageUrl: string) => void
}

const GalleryCarousel: React.FC<GalleryCarouselProps> = ({ gallery, onImageClick }) => {
  const [currentIndex, setCurrentIndex] = useState(0)
  const scrollContainerRef = useRef<HTMLDivElement>(null)
  const maxImages = Math.min(gallery.length, 8) // Backend supports max 8 images
  const columnsInLayout = 4 // Always calculate widths based on 4-column layout
  const imagesPerView = Math.min(columnsInLayout, maxImages) // Show up to 4 images, or fewer if not enough images
  const totalPages = Math.max(1, maxImages - imagesPerView + 1) // Pages calculation: max scrollable positions
  const currentPage = currentIndex + 1



  const handlePrevious = () => {
    setCurrentIndex((prev) => Math.max(0, prev - 1))
  }

  const handleNext = () => {
    setCurrentIndex((prev) => Math.min(maxImages - imagesPerView, prev + 1))
  }

  const canGoPrevious = currentIndex > 0
  const canGoNext = currentIndex < maxImages - imagesPerView

  if (!gallery || gallery.length === 0) {
    return (
      <div className="flex items-center justify-center py-8 bg-gray-50 rounded-lg border-2 border-dashed border-gray-200">
        <div className="text-center">
          <span className="text-4xl text-gray-300 mb-2 block">📷</span>
          <p className="text-gray-400 text-sm">No hay imágenes en la galería</p>
        </div>
      </div>
    )
  }

  return (
    <div className="relative">
      {/* Navigation Buttons */}
      <div className="flex items-center gap-2">
        <button
          onClick={handlePrevious}
          disabled={!canGoPrevious}
          className={`
            flex items-center justify-center w-10 h-10 rounded-full 
            transition-all duration-200 z-10
            ${canGoPrevious
              ? 'bg-white shadow-md hover:shadow-lg hover:bg-gray-50 text-gray-700'
              : 'bg-gray-100 text-gray-300 cursor-not-allowed'
            }
          `}
          aria-label="Previous image"
        >
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 19l-7-7 7-7"
            />
          </svg>
        </button>

        {/* Gallery Container */}
        <div
          ref={scrollContainerRef}
          className="flex-1 overflow-hidden"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          <div 
            className="flex gap-4 transition-transform duration-300 ease-in-out"
            style={{
              transform: `translateX(-${(currentIndex * 100) / imagesPerView}%)`,
              transition: 'transform 0.3s ease-in-out'
            }}
          >
            {gallery.slice(0, 8).map((item, index) => {
              const position = item?.thumbnail_position || '50% 50%'
              return (
                <div
                  key={`gallery-${item.id || index}`}
                  className="flex-shrink-0 cursor-pointer group"
                  style={{ 
                    width: `calc((100% - ${(columnsInLayout - 1) * 16}px) / ${columnsInLayout})`,
                    minWidth: `calc((100% - ${(columnsInLayout - 1) * 16}px) / ${columnsInLayout})`,
                    maxWidth: `calc((100% - ${(columnsInLayout - 1) * 16}px) / ${columnsInLayout})`
                  }}
                  onClick={() => onImageClick?.(item.image)}
                >
                  <div className="relative w-full overflow-hidden rounded-lg" style={{ aspectRatio: '1/1', maxHeight: '250px' }}>
                    <OptimizedImage
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                      style={{ objectPosition: position }}
                      src={item.image}
                      alt={item.caption || `Imagen de galería ${index + 1}`}
                      loading="lazy"
                      blur
                    />
                    {/* Hover overlay */}
                    <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-opacity duration-300 flex items-center justify-center">
                      <svg
                        className="w-8 h-8 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7"
                        />
                      </svg>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        <button
          onClick={handleNext}
          disabled={!canGoNext}
          className={`
            flex items-center justify-center w-10 h-10 rounded-full 
            transition-all duration-200 z-10
            ${canGoNext
              ? 'bg-white shadow-md hover:shadow-lg hover:bg-gray-50 text-gray-700'
              : 'bg-gray-100 text-gray-300 cursor-not-allowed'
            }
          `}
          aria-label="Next image"
        >
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 5l7 7-7 7"
            />
          </svg>
        </button>
      </div>

      {/* Pagination Indicators */}
      <div className="flex justify-center gap-2 mt-4">
        {Array.from({ length: totalPages }).map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentIndex(index)}
            className={`
              h-2 rounded-full transition-all duration-300
              ${index === currentIndex 
                ? 'w-8 bg-violet-600' 
                : 'w-2 bg-gray-300 hover:bg-gray-400'
              }
            `}
            aria-label={`Go to page ${index + 1}`}
          />
        ))}
      </div>

      {/* Page counter */}
      <div className="text-center mt-2 text-sm text-gray-500">
        Página {currentPage} / {totalPages}
      </div>
    </div>
  )
}

export default GalleryCarousel
