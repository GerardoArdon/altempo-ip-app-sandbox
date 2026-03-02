import { OptimizedImage } from '@/components'
import { ItemPropsConceptData } from '../ModalOrderPurchase'

const Concept = ({
  id,
  img,
  title,
  date,
  concept,
  type
}: ItemPropsConceptData) => {
  return (
    <div
      key={id}
      className="bg-white p-4 rounded-xl flex shadow-sm mb-2 border border-gray-200"
    >
      <div className="w-1/2 flex items-center gap-2">
        <div className="w-14 h-1w-14">
          <OptimizedImage
            className="w-full h-full object-cover rounded-full"
            src={img}
            alt="sign-up"
            loading="lazy"
            blur
          />
        </div>
        <div>
          <h3 className="text-md font-semibold">{title}</h3>
          <p className="text-gray-500 text-sm">Fecha: {date}</p>
        </div>
      </div>
      <div className="w-1/2">
        <div className="flex gap-1 justify-end">
          <p className="text-xs w-fit bg-[#B2FFBD] text-[#006000] h-fit rounded-xl px-2 py-1">
            {type}
          </p>
          <p className="text-xs w-fit bg-[#EDEEF1] text-[#4E535C] h-fit rounded-xl px-2 py-1">
            {concept}
          </p>
        </div>
      </div>
    </div>
  )
}

export default Concept
