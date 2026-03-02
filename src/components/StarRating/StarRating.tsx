import Star from '@assets/icons/star.svg?react'

interface StarRatingProps {
  rating: number
  onChange?: (rating: number) => void
  size?: number
}

const StarRating = ({ rating, onChange, size = 16 }: StarRatingProps) => {
  const maxStars = 5

  return (
    <div className="flex justify-center items-center">
      {[...Array(maxStars)].map((_, index) => {
        const fillPercent = Math.max(0, Math.min(1, rating - index))
        return (
          <button
            key={index}
            type="button"
            className="relative"
            style={{
              width: size,
              height: size,
              minWidth: size,
              minHeight: size,
              padding: 0,
              margin: 0,
              background: 'none',
              border: 'none',
            }}
            onClick={onChange ? () => onChange(index + 1) : undefined}
            tabIndex={onChange ? 0 : -1}
            aria-label={onChange ? `Calificar con ${index + 1} estrellas` : undefined}
          >
            <Star className="absolute inset-0 text-gray-300" style={{ width: size, height: size }} />
            <div
              className="absolute inset-0 overflow-hidden"
              style={{ width: `${fillPercent * 100}%` }}
            >
              <Star className="text-[#F1960F]" style={{ width: size, height: size }} />
            </div>
          </button>
        )
      })}
      <span className="ml-1 text-sm">{rating}</span>
    </div>
  )
}

export default StarRating
