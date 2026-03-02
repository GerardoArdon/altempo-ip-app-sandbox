interface CardCheckboxProps {
  id: number
  name?: React.ReactNode
  subtitle?: string
  image: string
  typeCheck: boolean
  checked: boolean
  onChange: () => void
  tooltipText?: string
}

const CardCheckbox = ({
  name,
  image,
  subtitle,
  typeCheck = false,
  checked,
  onChange,
  tooltipText
}: CardCheckboxProps) => {
  const baseClasses =
    'card-hunter relative w-full bg-cover bg-center bg-no-repeat rounded-xl overflow-hidden aspect-[4/5] max-w-sm transition-all duration-300 ease-in-out cursor-pointer transform hover:scale-105 focus:scale-105 hover:shadow-[0_0_20px_rgba(54,220,220,0.5)] shadow-[0_4px_15px_rgba(0,0,0,0.1)]'
  
  // Apply selection scaling similar to CustomCardButton
  const scaleClass = checked ? 'scale-[0.99]' : ''
  const cardContainer = `${baseClasses} ${scaleClass}`

  return (
    <div className="flex flex-col items-center w-full max-w-sm mx-auto relative">
      <div
        className={cardContainer}
        onClick={onChange}
        style={{
          backgroundImage: `url(${image})`,
          transition: 'all 0.3s ease-in-out',
          boxShadow: checked 
            ? '0 0 20px rgba(51, 204, 204, 0.5)' 
            : undefined,
          border: checked ? '2px solid #33CCCC' : '2px solid transparent'
        }}
      >
        {/* Background image with brightness filter */}
        <div 
          className="absolute inset-0 w-full h-full object-cover brightness-75 hover:brightness-90 transition-all duration-300"
          style={{
            backgroundImage: `url(${image})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat'
          }}
        />
        
        {/* Gradient overlay */}
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent transition-all duration-300 h-1/3 hover:h-2/3" />
        
        {/* Content container */}
        <div className="relative w-full h-full flex items-end justify-center p-6 z-10">
          {name && (
            <div className="text-white text-center font-bold text-xl leading-none">
              {name}
            </div>
          )}
        </div>
        
        {/* Square Checkbox */}
        {typeCheck && (
          <div className="absolute top-4 right-4 z-20">
            <div className={`w-6 h-6 rounded-md border-2 flex items-center justify-center transition-all duration-300 ${
              checked 
                ? 'bg-[#33CCCC] border-[#33CCCC] shadow-lg' 
                : 'bg-white/90 border-gray-300 hover:border-[#33CCCC]'
            }`}>
              {checked && (
                <svg 
                  className="w-4 h-4 text-white" 
                  fill="currentColor" 
                  viewBox="0 0 20 20"
                >
                  <path 
                    fillRule="evenodd" 
                    d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" 
                    clipRule="evenodd" 
                  />
                </svg>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Info Tooltip Button - Moved outside card to prevent clipping */}
      {tooltipText && (
        <div className="absolute top-4 left-4 z-30 group">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation() // Prevent card selection when clicking tooltip
            }}
            className="w-6 h-6 rounded-full bg-white/90 hover:bg-white border-2 border-gray-300 hover:border-[#33CCCC] flex items-center justify-center transition-all duration-300 shadow-md hover:shadow-lg cursor-help"
          >
            <svg 
              className="w-4 h-4 text-gray-600 group-hover:text-[#33CCCC]" 
              fill="currentColor" 
              viewBox="0 0 20 20"
            >
              <path 
                fillRule="evenodd" 
                d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" 
                clipRule="evenodd" 
              />
            </svg>
          </button>
          
          {/* Tooltip popup */}
          <div className="absolute left-0 top-8 w-64 p-4 bg-white rounded-lg shadow-2xl border-2 border-gray-200 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-40">
            <div className="text-sm text-gray-700 leading-relaxed">
              {tooltipText}
            </div>
            {/* Arrow pointing up */}
            <div className="absolute -top-2 left-2 w-4 h-4 bg-white border-l-2 border-t-2 border-gray-200 transform rotate-45"></div>
          </div>
        </div>
      )}

      {subtitle && (
        <p className="mt-4 text-center text-gray-700 font-medium text-base leading-tight max-w-full px-2">
          {subtitle}
        </p>
      )}
    </div>
  )
}

export default CardCheckbox
