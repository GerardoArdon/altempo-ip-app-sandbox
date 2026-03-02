import { OptimizedImage } from '@/components'

interface PropsInfoOrder {
  image: string
  name: string
  description: string
  children: React.ReactElement
}

const CardInfoOrder = (infoOrder: PropsInfoOrder) => {
  const { children, description, image, name } = infoOrder

  return (
    <div className="border-[1px] border-gray-300 rounded-lg w-full mt-10">
      <OptimizedImage
        className="rounded-t-lg h-[190px] object-cover object-top w-full"
        src={image}
        alt={name}
        loading="lazy"
        blur
      />
      <div className=""></div>
      <div className="p-4">
        <div className="">
          <p className="text-base font-semibold mb-1">Tu selección: {name}</p>
          <p className="text-sm text-[#717987] mb-4">{description}</p>
          <p className="text-base font-semibold mb-2">¿Qué incluye este servicio?</p>
        </div>
        <div className='pl-8'>
          {children}
        </div>
        {/* <p className="text-[#717987] pt-5">
          *Los items marcados estan sujetos a revision por scouting
        </p> */}
      </div>
    </div>
  )
}

export default CardInfoOrder
