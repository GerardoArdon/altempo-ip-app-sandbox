import { Buttons } from '@/components'
import React from 'react'

type ItemSlider = {
  image: string
  title: string
  checked: boolean
  onChange: () => void
}

const ItemSlider: React.FC<ItemSlider> = ({
  image,
  title,
  checked,
  onChange
}) => {
  return (
    <div className="w-[260px] h-[110px]" onClick={onChange}>
      <div
        style={{ backgroundImage: `url(${image})` }}
        className="relative h-full bg-cover bg-center rounded-lg bg-[#000] p-5 hover:cursor-pointer shadow-lg transition-all duration-75 ease-linear hover:shadow-main-300 hover:border-2 border-main-500 hover:outline-[3px] hover:outline-[#33cccc] hover:outline-offset-0 hover:rounded-lg"
      >
        <h2 className="text-white font-bold text-2xl drop-shadow-sm">
          {title}
        </h2>
        <div className="absolute top-3 right-3 z-10">
          <Buttons.Checkbox checked={checked} onChange={onChange} />
        </div>
      </div>
    </div>
  )
}

export default ItemSlider
