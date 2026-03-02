import React, { useState } from 'react'
import IconCheck from '@assets/icons/check.svg?react'

interface TarjetaProps {
  icon: React.ReactElement
  state: boolean
  text: string
  onClick?: () => void
}

const IconFilterEvent: React.FC<TarjetaProps> = ({ icon, state, text, onClick }) => {
  const [localState, setLocalState] = useState(state)

  const handleClick = () => {
    setLocalState(!localState)
    if (onClick) {
      onClick()
    }
  }

  return (
    <div
      className={`
        hover:cursor-pointer
        flex flex-col items-center justify-center
        w-36 h-36
        border rounded-xl
        relative
        ${
          localState ? 'border-main-500 bg-main-50' : 'border-gray-300 bg-white'
        }
      `}
      onClick={handleClick}
    >
      {localState && (
        <div className="absolute -top-1 -right-1 bg-main-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs">
          <IconCheck />
        </div>
      )}
      <div className="text-main-500 text-xl md:text-4xl">{icon}</div>
      <div className="text-center mt-2 text-sm">
        <p className="text-[#4E535C] px-3">{text}</p>
      </div>
    </div>
  )
}

export default IconFilterEvent
