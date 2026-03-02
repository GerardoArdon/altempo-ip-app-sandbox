import React, { useState, useRef, useEffect } from 'react'

interface ImagePositionEditorProps {
  imageUrl: string
  aspectRatio?: 'square' | 'cover' | 'custom'
  customAspectRatio?: number // width / height
  initialPosition?: string
  onPositionChange: (position: string) => void
  containerClassName?: string
}

const ImagePositionEditor: React.FC<ImagePositionEditorProps> = ({
  imageUrl,
  aspectRatio = 'square',
  customAspectRatio,
  initialPosition = '50% 50%',
  onPositionChange,
  containerClassName = ''
}) => {
  // Parse initial position
  const parsePosition = (pos: string): { x: number; y: number } => {
    const [xStr, yStr] = pos.split(' ')
    return {
      x: parseInt(xStr) || 50,
      y: parseInt(yStr) || 50
    }
  }

  const [position, setPosition] = useState(parsePosition(initialPosition))
  const [isDragging, setIsDragging] = useState(false)
  const previewRef = useRef<HTMLDivElement>(null)

  // Update position and notify parent
  const updatePosition = (newPosition: { x: number; y: number }) => {
    setPosition(newPosition)
    onPositionChange(`${newPosition.x}% ${newPosition.y}%`)
  }

  // Handle slider changes
  const handleXChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    updatePosition({ ...position, x: parseInt(e.target.value) })
  }

  const handleYChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    updatePosition({ ...position, y: parseInt(e.target.value) })
  }

  // Handle mouse drag on preview
  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    setIsDragging(true)
    updatePositionFromEvent(e)
  }

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (isDragging) {
      updatePositionFromEvent(e)
    }
  }

  const handleMouseUp = () => {
    setIsDragging(false)
  }

  const updatePositionFromEvent = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!previewRef.current) return

    const rect = previewRef.current.getBoundingClientRect()
    const x = ((e.clientX - rect.left) / rect.width) * 100
    const y = ((e.clientY - rect.top) / rect.height) * 100

    updatePosition({
      x: Math.max(0, Math.min(100, Math.round(x))),
      y: Math.max(0, Math.min(100, Math.round(y)))
    })
  }

  // Reset to center
  const handleReset = () => {
    updatePosition({ x: 50, y: 50 })
  }

  // Calculate aspect ratio class
  const getAspectRatioStyle = () => {
    if (aspectRatio === 'square') return 'aspect-square'
    if (aspectRatio === 'cover') return 'aspect-[3/1]'
    if (customAspectRatio) {
      return '' // Will use inline style
    }
    return 'aspect-square'
  }

  const getAspectRatioInlineStyle = () => {
    if (aspectRatio === 'custom' && customAspectRatio) {
      return { aspectRatio: customAspectRatio.toString() }
    }
    return {}
  }

  useEffect(() => {
    const handleGlobalMouseUp = () => setIsDragging(false)
    window.addEventListener('mouseup', handleGlobalMouseUp)
    return () => window.removeEventListener('mouseup', handleGlobalMouseUp)
  }, [])

  return (
    <div className={`space-y-4 ${containerClassName}`}>
      {/* Preview */}
      <div className="space-y-2">
        <label className="block text-sm font-medium text-gray-700">
          Vista previa - Arrastra para ajustar
        </label>
        <div
          ref={previewRef}
          className={`relative overflow-hidden rounded-lg border-2 border-gray-300 cursor-move ${getAspectRatioStyle()}`}
          style={getAspectRatioInlineStyle()}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
        >
          <img
            src={imageUrl}
            alt="Preview"
            className="w-full h-full object-cover pointer-events-none select-none"
            style={{
              objectPosition: `${position.x}% ${position.y}%`
            }}
            draggable={false}
          />
          
          {/* Crosshair indicator */}
          <div
            className="absolute w-6 h-6 pointer-events-none"
            style={{
              left: `${position.x}%`,
              top: `${position.y}%`,
              transform: 'translate(-50%, -50%)'
            }}
          >
            <div className="absolute inset-0 border-2 border-white rounded-full shadow-lg"></div>
            <div className="absolute inset-0.5 border-2 border-blue-500 rounded-full"></div>
          </div>

          {/* Guide text */}
          {isDragging && (
            <div className="absolute top-2 left-2 bg-black bg-opacity-75 text-white text-xs px-2 py-1 rounded">
              {position.x}%, {position.y}%
            </div>
          )}
        </div>
        <p className="text-xs text-gray-500">
          Arrastra sobre la imagen o usa los controles para ajustar la posición
        </p>
      </div>

      {/* Sliders */}
      <div className="space-y-3">
        {/* Horizontal Position */}
        <div className="space-y-1">
          <div className="flex justify-between items-center">
            <label className="text-sm font-medium text-gray-700">
              Posición horizontal
            </label>
            <span className="text-sm text-gray-500">{position.x}%</span>
          </div>
          <input
            type="range"
            min="0"
            max="100"
            value={position.x}
            onChange={handleXChange}
            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
          />
          <div className="flex justify-between text-xs text-gray-400">
            <span>Izquierda</span>
            <span>Centro</span>
            <span>Derecha</span>
          </div>
        </div>

        {/* Vertical Position */}
        <div className="space-y-1">
          <div className="flex justify-between items-center">
            <label className="text-sm font-medium text-gray-700">
              Posición vertical
            </label>
            <span className="text-sm text-gray-500">{position.y}%</span>
          </div>
          <input
            type="range"
            min="0"
            max="100"
            value={position.y}
            onChange={handleYChange}
            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
          />
          <div className="flex justify-between text-xs text-gray-400">
            <span>Arriba</span>
            <span>Centro</span>
            <span>Abajo</span>
          </div>
        </div>
      </div>

      {/* Reset Button */}
      <button
        type="button"
        onClick={handleReset}
        className="text-sm text-blue-600 hover:text-blue-800 transition-colors"
      >
        ↻ Restablecer al centro
      </button>

      <style>{`
        .slider::-webkit-slider-thumb {
          appearance: none;
          width: 16px;
          height: 16px;
          background: #3b82f6;
          cursor: pointer;
          border-radius: 50%;
          border: 2px solid white;
          box-shadow: 0 2px 4px rgba(0,0,0,0.2);
        }

        .slider::-moz-range-thumb {
          width: 16px;
          height: 16px;
          background: #3b82f6;
          cursor: pointer;
          border-radius: 50%;
          border: 2px solid white;
          box-shadow: 0 2px 4px rgba(0,0,0,0.2);
        }

        .slider::-webkit-slider-thumb:hover {
          background: #2563eb;
        }

        .slider::-moz-range-thumb:hover {
          background: #2563eb;
        }
      `}</style>
    </div>
  )
}

export default ImagePositionEditor
