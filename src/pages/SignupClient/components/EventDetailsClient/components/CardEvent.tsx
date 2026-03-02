type CardEventProps = {
  id: number
  name: string
  description: string
  icon: React.ReactElement
  active: boolean
  onSelect: (id: number) => void
}

const CardEvent: React.FC<CardEventProps> = ({
  id,
  name,
  description,
  icon,
  active,
  onSelect
}) => {
  return (
    <a
      onClick={() => onSelect(id)}
      className={`mt-4 border-[1px] rounded-lg border-main-100 hover:border-[1px] hover:border-main-500 block hover:cursor-pointer ${
        active ? 'border-main-500' : 'border-main-100 hover:border-main-500'
      }`}
    >
      <div className="bg-main-100 p-4 rounded-t-lg flex justify-center">
        {icon}
      </div>
      <div className="p-4 rounded-e-md">
        <p className="text-main-500 font-bold">{name}</p>
        <p className="text-[#888FA8]">- {description}</p>
      </div>
    </a>
  )
}

export default CardEvent
