import { OptimizedImage } from '@/components'
import Gallery from '@assets/images/ambientacion-musical.webp'
import useEmblaCarousel from 'embla-carousel-react'
import classNames from 'classnames'
import { ORDER_STATUS_CHIP_STYLES, ORDER_STATUS_CHIP_DEFAULT, ORDER_STATUS_LABELS, OrderStatus } from '@/enums/orderStatus.enum'

import Events from "./Events";

export interface PropsEvents {
  id: number
  title: string
  description: string
  date: string
  location: string
  tag: string
  showStatus: boolean
  titleStatus: string
  descriptionStatus: string
  status: string
}

interface PropsDataEvents {
  data: PropsEvents[]
  goToOrderScreen?: (id: string) => void
}

const OrderSlider = ({ data, goToOrderScreen }: PropsDataEvents) => {

  const [emblaRef] = useEmblaCarousel({ dragFree: true });

  return (
    <div className="relative select-none w-full">{/* embla */}
      <div ref={emblaRef} className='relative z-[1] overflow-hidden max-w-full' > {/* embla_viewport */}
        <div className='flex gap-2 md:gap-4 touch-pan-y touch-pinch-zoom' > {/* embla_container */}
          {(data ?? []).map((item: PropsEvents) => (
            <div className='flex-[0_0_400px] sm:flex-[0_0_500px] md:flex-[0_0_600px] lg:flex-[0_0_550px] xl:flex-[0_0_600px] 2xl:flex-[0_0_800px]' key={item.id}>{/* embla_slide */}
              <div
                className="relative h-full flex-shrink-0 rounded-xl border-[1px] border-[#dedede] p-5 hover:cursor-pointer"
                onClick={() => {
                  if (goToOrderScreen) {
                    goToOrderScreen(item.title)
                  }
                }}
              >
                <div className={classNames(
                  'absolute top-3 right-3 px-3 py-[3px] rounded-full text-xs font-semibold',
                  ORDER_STATUS_CHIP_STYLES[item.status] || ORDER_STATUS_CHIP_DEFAULT
                )}>
                  {ORDER_STATUS_LABELS[item.status] || item.status}
                </div>
                <div className="flex flex-wrap justify-between mb-2 pr-24">
                  <div className="flex gap-3">
                    <OptimizedImage
                      className="card-image rounded-full"
                      src={Gallery}
                      width={55}
                      height={55}
                      alt="sign-up"
                      loading="lazy"
                      blur
                    />
                    <div>
                      <h6 className="font-medium">{item.title}</h6>
                      <p className="text-gray-500 text-xs">{item.location}</p>
                      <p className="text-gray-500 text-xs">Fecha: {item.date}</p>
                    </div>
                  </div>
                </div>
                <div className="mb-5">
                  <div className="flex gap-0.5">
                    {item.status === OrderStatus.ORDER_CLOSED && <div className='text-gray-500' >Esta orden ha sido cerrada</div>}
                    {item.status === OrderStatus.ORDER_CANCELLED && <div className='text-gray-500' >Esta orden ha sido cancelada</div>}
                    {item.status === OrderStatus.ORDER_DELETED && <div className='text-gray-500' >Esta orden ha sido eliminada</div>}
                    {(item.status !== OrderStatus.ORDER_CLOSED && item.status !== OrderStatus.ORDER_CANCELLED && item.status !== OrderStatus.ORDER_DELETED) && <Events status={item.status} />}
                  </div>
                </div>
                {
                  item.showStatus && (
                    <div className="bg-gray-100 rounded-2xl py-4 px-3">
                      <h6 className="font-bold text-sm">
                        {item.titleStatus}
                      </h6>
                      <p className="text-sm">
                        {item.descriptionStatus}
                      </p>
                    </div>
                  )
                }
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
export default OrderSlider
