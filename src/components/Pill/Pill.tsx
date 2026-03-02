import { Buttons } from '@/components'
import CloseIcon from '@assets/icons/close.svg?react'

const Pill = ({ name, onClick }: { name: string; onClick?: () => void }) => {
  return (
    <Buttons.OutlineButton
      className={`!border-[1px] !border-[#B4BAC5] ${onClick ? '!rounded-full' : '!rounded-lg'
        }`}
    >
      <span className="!text-sm !font-medium !text-[#4E535C]">{name}</span>
      {onClick && <CloseIcon onClick={onClick} />}
    </Buttons.OutlineButton>
  )
}

export default Pill

export const PillFilters = ({ name, onClick }: { name: string; onClick?: () => void }) => {
  return (
    <div >
      <div className='select-none border border-gray-300 rounded-full pl-3 pr-1 py-1 text-xs flex justify-center items-center gap-1'>
        {name}
        {onClick && <div className='hover:bg-black/20 rounded-full aspect-square p-0.5 cursor-pointer duration-300' ><CloseIcon className='size-4' onClick={onClick} /></div>}
      </div>
    </div>
    // <Buttons.OutlineButton className={`!border-[1px] !border-[#B4BAC5] ${onClick ? '!rounded-full' : '!rounded-lg'}`}
    // >
    //   <span className="!text-sm !font-medium !text-[#4E535C]">{name}</span>
    //   {onClick && <CloseIcon onClick={onClick} />}
    // </Buttons.OutlineButton>
  )
}