import { useNavigate } from 'react-router-dom'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation, A11y } from 'swiper/modules'
import CardEventConcept from '../CardEventConcept'
import { OrderTemplate } from '../../hooks/useStudent'
import AddIcon from '@assets/icons/add.svg?react'
import { PurchaseOrderTypes } from '@/enums/purchaseOrderTypes.enum'
import 'swiper/css'
import 'swiper/css/navigation'
import { usePurchaseOrderType } from '@/store/routeStore'

interface Slider {
  data: OrderTemplate[]
}

const EventsSlider = ({ data }: Slider) => {
  const navigate = useNavigate()
  const { setCurrentOrderType, setCurrentOrder } = usePurchaseOrderType()

  const goToCustomOrder = () => {
    setCurrentOrderType(PurchaseOrderTypes.BLANK_ORDER)
    navigate('/signup-client')
  }

  const goToTemplateOrder = (item: any) => {
    setCurrentOrder(item)
    setCurrentOrderType(PurchaseOrderTypes.TEMPLATE_ORDER)
    navigate('/signup-client')
  }

  return (
    <Swiper
      modules={[Navigation, A11y]}
      className="event-slider relative !-mt-10 !pt-14 !pb-10 w-full sm:w-[500px] md:w-[700px] lg:w-[650px] xl:w-[1000px] 2xl:w-[1200px]"
      spaceBetween={50}
      slidesPerView={1}
      navigation
      pagination={{ clickable: true }}
      scrollbar={{ draggable: true }}
      breakpoints={{
        320: {
          slidesPerView: 1,
          spaceBetween: 10
        },
        640: {
          slidesPerView: 2,
          spaceBetween: 10
        },
        1024: {
          slidesPerView: 3,
          spaceBetween: 10
        },
        1200: {
          slidesPerView: 4,
          spaceBetween: 10
        }
      }}
    >
      <SwiperSlide className="flex !h-auto">
        <div
          className="card-slider-event-concept first-card hover:cursor-pointer hover:bg-gray-50 transition-colors duration-300"
          onClick={goToCustomOrder}
        >
          <div className="img-container"></div>
          <div className="card-body">
            <AddIcon />
            <p>
              Crea un nuevo evento <br /> o concepto
            </p>
          </div>
        </div>
      </SwiperSlide>

      {data.map((item: OrderTemplate) => {
        const { id, description, idea, image, featured_tag, name } = item

        return (
          <SwiperSlide key={id} onClick={() => {
            goToTemplateOrder(item)
          }}>
            <CardEventConcept
              description={description}
              footerText={idea}
              imgUrl={image}
              tag={featured_tag}
              title={name}
            />
          </SwiperSlide>
        )
      })}
    </Swiper>
  )
}

export default EventsSlider
