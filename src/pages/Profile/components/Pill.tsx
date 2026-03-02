import { Buttons } from '@/components'

const Pill = ({ name }: { name: string }) => {
  return (
    <Buttons.OutlineButton className="!border-[1px] !border-[#B4BAC5] !rounded-lg">
      <span className="!text-sm !font-medium !text-[#4E535C]">{name}</span>
    </Buttons.OutlineButton>
  )
}

export default Pill
