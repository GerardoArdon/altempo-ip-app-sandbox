import React from 'react'
import BackgroundProfile from '@assets/images/background-profile.webp'
import ImageProfile from '@assets/images/image-profile.webp'
import Checkmark from '@assets/icons/checkmark.svg?react'
import AvailabilityToggle from '@/components/AvailabilityToggle'

type TopHeaderProps = {
  isAvailable?: boolean
  onToggleAvailability?: (next: boolean) => void
}

const TopHeader: React.FC<TopHeaderProps> = ({
  isAvailable,
  onToggleAvailability
}) => {
  return (
    <div>
      <div className="flex items-center justify-between mb-3">
        <AvailabilityToggle />
        <label className="inline-flex items-center cursor-pointer">
          <input
            type="checkbox"
            className="sr-only peer"
            checked={!!isAvailable}
            onChange={(e) => onToggleAvailability?.(e.target.checked)}
          />
          <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute relative after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-main-500" />
        </label>
      </div>
      <div
        className="relative h-32 w-full bg-cover bg-no-repeat bg-center rounded-b-2xl flex justify-center"
        style={{ backgroundImage: `url(${BackgroundProfile})` }}
      >
        <div
          className="image-profile"
          style={{ backgroundImage: `url(${ImageProfile})` }}
        >
          <Checkmark className="checkmark" />
        </div>
      </div>
    </div>
  )
}

export default TopHeader
