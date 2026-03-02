import { useEffect, useState } from 'react'
import cn from 'classnames'
import { useNavigate, Navigate, useSearchParams } from 'react-router-dom'
import {
  Box,
  Buttons,
  Loader,
  Modals,
  OptimizedImage,
  Pill,
  StarRating
} from '@/components'
import { CommonPageProps } from '@/types'
import BackgroundProfile from '@assets/images/banner-order.jpg'
import ArrowLeftIcon from '@assets/icons/arrow-left-white.svg?react'
import EditIcon from '@assets/icons/edit-pencil.svg?react'
import CancelIcon from '@assets/icons/arrow-service.svg?react'
import WhatsNext from './components/WhatsNext'
import Resume from '@/components/Resume'
import styles from './styles'
import ImageProfile from '@assets/images/image-profile.webp'
import ItemDraft from './components/ItemDraft'
import Checked from '@assets/images/check-circles.png'
import useOrder, { OrderItem } from './hooks/useOrder'
import CardInfoOrder from '../SignupClient/components/SiteLogisticEvent/components/CardInfoOrder'

import Stepper from "@/components/Steps";
import { useStepsContext } from '@/contexts/ProviderMenuEvent'
import { useAuthStore } from '@/store/authStore'
import { AccountTypes } from '@/enums/accountTypes.enum'
import { ORDER_STATUS_CHIP_STYLES, ORDER_STATUS_CHIP_DEFAULT, ORDER_STATUS_LABELS, OrderStatus } from '@/enums/orderStatus.enum'
import ModalClosed from './components/ModalClosed'
import ModalMusicianConfirm from './components/ModalMusicianConfirm'

/* const PUBLIC_PROFILE_TAGS = ['Ejecutivos', 'Viajeros premium'] */
/* const INSIDE_TAGS = [
  'El 65% de los clientes en tu sector prefieren sonidos orgánicos y acústicos.',
  'Crecimiento del 20% en reproducciones de jazz en entornos de lujo este año.',
  'Predilección por ritmos suaves después de las 7 p.m.'
] */
/* const GALLERY_MOCK = [
  'https://tastesbetterfromscratch.com/wp-content/uploads/2020/03/Bread-Recipe-5-2.jpg',
  'https://tastesbetterfromscratch.com/wp-content/uploads/2020/03/Bread-Recipe-5-2.jpg',
  'https://tastesbetterfromscratch.com/wp-content/uploads/2020/03/Bread-Recipe-5-2.jpg',
  'https://media-cdn2.greatbritishchefs.com/media/dpxlpcgd/img23244.jpg',
  'https://tastesbetterfromscratch.com/wp-content/uploads/2020/03/Bread-Recipe-5-2.jpg'
] */

const ShowItem = (props: { label: string, value?: string }) => {
  if (!props.value) {
    return <></>
  }
  return (
    <>
      <p className="text-[#18243E] mb-1 font-medium text-sm mt-3">
        {props.label}
      </p>
      <p className="font-light text-sm">
        {props.value}
      </p>
    </>
  )
}

const ItemOrderComponent = (props: { orderItem: OrderItem }) => (
  <div className="mb-6 border-[1px] border-gray-200 rounded-lg p-4 bg-white hover:shadow-md transition-shadow">
    <div className="flex flex-col md:flex-row gap-4">
      <div className="relative flex flex-col items-center w-32 aspect-square flex-shrink-0">
        <div className="absolute z-[1] top-0 right-0 left-0 bottom-0 size-full">
          <OptimizedImage
            alt="sign-up"
            className="w-full h-full object-cover rounded-lg"
            src={props.orderItem.category_music?.image}
            loading="lazy"
            blur
          />
        </div>
        <div className='relative z-[2] p-2 text-center leading-[1.2] flex justify-center items-center size-full bg-black/40 rounded-lg hover:bg-black/50 transition-all'>
          <span className="text-sm font-semibold text-white">{props.orderItem.category_music?.name}</span>
        </div>
      </div>
      <div className="flex flex-col gap-3 flex-grow justify-between">
        <div>
          <p className="text-lg font-semibold text-[#18243E] mb-3">
            {props.orderItem.category_music?.name}
          </p>
          <div className="flex gap-2 flex-wrap">
            {
              props.orderItem.instruments?.map(item => (
                <Pill name={item.name} key={item.id} />
              ))
            }
            {
              props.orderItem.dj_type && <Pill name={props.orderItem.dj_type.name} />
            }
            {
              props.orderItem.musician_voice_type && <Pill name={props.orderItem.musician_voice_type.name} />
            }
          </div>
        </div>
      </div>
    </div>
  </div>
)

const Order: React.FC<CommonPageProps> = () => {
  const navigate = useNavigate()
  const [searchParams, setSearchParams] = useSearchParams()
  const { setChildCompleted } = useStepsContext()
  const authUser = useAuthStore((state) => state.user)
  const isTalentHunter = authUser?.accountType === AccountTypes.TALENT_HUNTER
  const { dataOrder, loading, dataOrderItem, cancelOrder, refetch, refreshStatus, refreshingStatus } = useOrder()

  // Refresh order data when tab regains focus
  useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.visibilityState === 'visible') {
        refreshStatus()
        refetch()
      }
    }
    document.addEventListener('visibilitychange', handleVisibilityChange)
    return () => document.removeEventListener('visibilitychange', handleVisibilityChange)
  }, [refetch, refreshStatus])

  const [modalDraft, setModalDraft] = useState(false)
  const [modalDraftConfirmed, setModalDraftConfirmed] = useState(false)
  const [modalCancel, setModalCancel] = useState(false)
  const [modalClosed, setModalClosed] = useState(false) // Estado para el modal de notificación
  const [modalMusicianConfirm, setModalMusicianConfirm] = useState(false)

  const [originalDraft, setOriginalDraft] = useState(true)

  useEffect(() => {
    // Marcar "Brief del proyecto completado" porque todo lo previo se asume completado al llegar a esta página
    setChildCompleted('conceptualization_brief_completed', true)

    // Abrir el modal si el parámetro "view=closed" está presente en la URL
    if (searchParams.get('view') === 'closed') {
      setModalClosed(true)
    }
    if (searchParams.get('view') === 'confirm_music') {
      setModalMusicianConfirm(true)
    }
  }, [setChildCompleted, searchParams])


  if (loading) {
    return <Loader loading={loading} />
  }

  if (!dataOrder) {
    return <Navigate to="/not-found" replace />
  }

  const onChange = () => setOriginalDraft(!originalDraft)

  return (
    <div className={cn(styles)}>
      <div className="container-profile px-2 md:px-0 !pt-0 md:pt-[2rem]">
        <Stepper className="mb-5 sticky top-0 pt-4 -mx-2 px-2 pb-2 z-20 bg-white md:py-4" currentStep="conceptualization" />

        <div
          className="relative w-full bg-cover text-white p-5 bg-no-repeat bg-center rounded-2xl"
          style={{ backgroundImage: `url(${BackgroundProfile})` }}
        >
          <div className="w-full flex items-center justify-between my-2">
            <Buttons.DefaultButton
              className="!bg-transparent"
              onClick={() => navigate(-1)}
            >
              <ArrowLeftIcon className="icon" />
              <span className="text-white">Regresar</span>
            </Buttons.DefaultButton>
            {dataOrder.status && (
              <div className={cn(
                'px-4 py-1.5 rounded-full text-xs font-semibold flex items-center gap-1.5 transition-opacity',
                ORDER_STATUS_CHIP_STYLES[dataOrder.status] || ORDER_STATUS_CHIP_DEFAULT
              )}>
                {refreshingStatus && (
                  <svg className="w-3 h-3 animate-spin" viewBox="0 0 16 16" fill="none">
                    <circle cx="8" cy="8" r="6.5" stroke="currentColor" strokeWidth="2" strokeDasharray="10 20" />
                  </svg>
                )}
                {ORDER_STATUS_LABELS[dataOrder.status] || dataOrder.status}
              </div>
            )}
          </div>
          <p>
            {dataOrder.order_number}
          </p>
          <p className="text-h_1 font-bold">
            {dataOrder.event_type?.name}
          </p>
          <p>
            {dataOrder.event_type?.description}
          </p>
          <div className="flex gap-4 w-full md:w-1/2 my-5">
            <StarRating rating={4.5} />
            <div className="border-l-[1px] border-l-white pl-2 ml-2">
              <p>Intermedio</p>
            </div>
            <div className="border-l-[1px] border-l-white pl-2 ml-2">
              <p>
                {dataOrder.event_date}
              </p>
            </div>
          </div>
          {
            isTalentHunter && dataOrder.status !== OrderStatus.ORDER_CANCELLED && (
              <div
                className="flex"
              >
                <Buttons.DefaultButton
                  className="!bg-[#ffffff30] border-[1px] border-white !px-5"
                  onClick={() => navigate(`/signup-client-update?id=${dataOrder.order_number}`)}
                >
                  <EditIcon className="icon" />
                  <span className="text-white">Editar</span>
                </Buttons.DefaultButton>
                <Buttons.DefaultButton
                  className="!bg-[#ffffff30] border-[1px] border-white !px-5 ml-2"
                  onClick={() => {
                    setModalCancel(true)
                  }}
                >
                  <CancelIcon className="icon" />
                  <span className="text-white">Cancelar</span>
                </Buttons.DefaultButton>
              </div>
            )
          }
        </div>
        <WhatsNext
          dataOrder={dataOrder}
        />

        <div className="flex flex-col md:flex-row gap-4">
          <div className="w-full md:w-8/12 lg:w-9/12">
            {
              (dataOrder.path === 'band' || dataOrder.path === 'blank' || dataOrder.path === 'artist' || dataOrder.path === 'soundequipment') && (
                <Box style="mb-5">
                  <p className="text-[#18243E] mb-3 font-semibold text-lg">
                    Concepto y detalles generales
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8">
                    {/* Columna 1 */}
                    <div>
                      <ShowItem
                        label='Tipo de ocasión'
                        value={dataOrder.event_type?.name}
                      />

                      <ShowItem
                        label='Objetivos de la experiencia musical'
                        value={dataOrder.event_goal?.name}
                      />

                      <ShowItem
                        label='Requisitos Deseados'
                        value={dataOrder.has_specific_requirements ? dataOrder.specific_requirements : 'No'}
                      />

                      {
                        dataOrder.music_genre_tags?.length > 0 && (
                          <>
                            <p className="text-[#18243E] mb-2 font-medium text-sm mt-3">
                              Generos músicales
                            </p>
                            <div className="flex gap-2 flex-wrap">
                              {dataOrder.music_genre_tags.map((item) => (
                                <Pill name={item.name} key={item.id} />
                              ))}
                            </div>
                          </>
                        )
                      }

                      {
                        dataOrder.categories_music.length > 0 && (
                          <>
                            <p className="text-[#18243E] mb-2 font-medium text-sm mt-3">
                              Categorías músicales
                            </p>

                            <div className="flex flex-wrap gap-4 border-[1px] border-main-500 rounded-lg px-4 py-2 mt-2 bg-main-50">
                              {dataOrder.categories_music.map((item, index) => (
                                <div className="relative flex flex-col items-center w-28 aspect-square" key={'profile-gallery-' + index}>
                                  <div className="absolute z-[1] top-0 right-0 left-0 bottom-0 size-full">
                                    <OptimizedImage
                                      className="w-full h-full object-cover rounded"
                                      src={item.image}
                                      alt="sign-up"
                                      loading="lazy"
                                      blur
                                    />
                                  </div>
                                  <div className='relative z-[2] p-1 text-center leading-[1.1] flex justify-center items-center size-full bg-black/50 rounded-lg'>
                                    <span className="text-xs text-white">{item.name}</span>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </>
                        )
                      }
                    </div>

                    {/* Columna 2 */}
                    <div>
                      <ShowItem
                        label='Enfocado a'
                        value={dataOrder.event_goal?.customer_lifecycle.name}
                      />

                      <ShowItem
                        label='Ambiente deseado'
                        value={dataOrder.ambiance_type?.name}
                      />

                      <ShowItem
                        label='Idea de eventos de referencia'
                        value={dataOrder.ideas_requirements}
                      />

                      {
                        dataOrder.list_equipment.length > 0 && (
                          <>
                            <p className="text-[#18243E] mb-2 font-medium text-sm mt-3">
                              Equipo de sonido
                            </p>

                            <div className="flex flex-wrap gap-4 border-[1px] border-main-500 rounded-lg px-4 py-2 mt-2 bg-main-50">
                              {dataOrder.list_equipment.map((item, index) => (
                                <div className="relative flex flex-col items-center w-28 aspect-square" key={'profile-gallery-' + index}>
                                  <div className="absolute z-[1] top-0 right-0 left-0 bottom-0 size-full">
                                    <OptimizedImage
                                      className="w-full h-full object-cover rounded"
                                      src={item.image}
                                      alt="sign-up"
                                      loading="lazy"
                                      blur
                                    />
                                  </div>
                                  <div className='relative z-[2] p-1 text-center leading-[1.1] flex justify-center items-center size-full bg-black/50 rounded-lg'>
                                    <span className="text-xs text-white">{item.name}</span>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </>
                        )
                      }
                    </div>
                  </div>
                </Box>
              )
            }

            {
              dataOrder?.path === 'template' && (
                <Box style="mb-5">
                  <p className="text-[#18243E] mb-3 font-semibold text-lg">
                    Orden predefinida
                  </p>
                  <CardInfoOrder
                    description={dataOrder?.order_template.description}
                    image={dataOrder?.order_template.image}
                    name={dataOrder?.order_template.name}
                  >
                    <ul className="list-disc pl-4">
                      <li>
                        {dataOrder?.order_template.idea}
                      </li>
                      <li>
                        {dataOrder?.order_template.personalization}
                      </li>
                    </ul>
                  </CardInfoOrder>
                </Box>
              )
            }

            {
              dataOrder?.path === 'band' && (
                <Box style="mb-5">
                  <p className="text-[#18243E] mb-3 font-semibold text-lg">
                    Servicio Específico
                  </p>

                  {
                    dataOrderItem?.map((item) => (
                      <div key={item.id}>
                        <ItemOrderComponent
                          orderItem={item}
                        />
                      </div>
                    ))
                  }
                </Box>
              )
            }

            <Box style="mb-5">
              <p className="text-[#18243E] mb-3 font-semibold text-lg">
                Logística del evento
              </p>

              <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
                {/* Columna izquierda: Mapa */}
                <div className="aspect-square">
                  <iframe
                    width="100%"
                    height="100%"
                    className="rounded-lg"
                    loading="lazy"
                    allowFullScreen
                    src={`https://maps.google.com/maps?q=${dataOrder.latitude},${dataOrder.longitude}&z=15&output=embed`}
                  />
                </div>

                {/* Columna derecha: Detalles en 2 columnas */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6">
                  <div>
                    <ShowItem label='Ciudad' value={dataOrder.event_city} />
                    <ShowItem label='Modalidad' value={dataOrder.modality?.display_name} />
                    <ShowItem
                      label='Sector'
                      value={dataOrder.venue_type === 'outdoor' ? 'Al aire libre' : 'Espacio cerrado'}
                    />
                    <ShowItem
                      label='Equipo de sonido'
                      value={
                        dataOrder.sound_setup === 'own_equipment' ? 'Tenemos equipo propio' :
                          dataOrder.sound_setup === 'musician_provided_equipment' ? 'Necesitamos que el profesional lleve su propio equipo' :
                            dataOrder.sound_setup === 'advice_needed' ? 'No estamos seguro, requerimos asesoria' : undefined
                      }
                    />
                    <ShowItem
                      label='Duración del evento'
                      value={
                        dataOrder.event_duration === 'one_hour' ? '1 - 2 horas' :
                          dataOrder.event_duration === 'one_and_two_hours' ? '3 - 4 horas' :
                            dataOrder.event_duration === 'three_and_four_hours' ? 'Más de 4 horas' :
                              dataOrder.event_duration === 'custom' && dataOrder.custom_duration ? dataOrder.custom_duration : undefined
                      }
                    />
                  </div>
                  <div>
                    <ShowItem label='Dirección' value={dataOrder.event_address} />
                    <ShowItem label='Fecha del evento' value={dataOrder.event_date} />
                    <ShowItem
                      label='Aforo estimado'
                      value={
                        dataOrder.estimated_capacity === 'Less_than_50' ? 'Menos de 50' :
                          dataOrder.estimated_capacity === '50_and_100' ? 'Entre 50 y 100' :
                            dataOrder.estimated_capacity === '100_and_300' ? 'Entre 100 y 300' :
                              dataOrder.estimated_capacity === '300_and_500' ? 'Entre 300 y 500' :
                                dataOrder.estimated_capacity === 'more_than_500' ? 'Más de 500' : undefined
                      }
                    />
                    <ShowItem
                      label='Restricciones de sonido'
                      value={dataOrder.sound_restriction ? 'Sí' : 'No'}
                    />
                    <ShowItem label='Scouting del lugar' value={dataOrder.visit.visit_date} />
                  </div>
                </div>
              </div>

              <ShowItem
                label='Requerimiento adicional'
                value={dataOrder.additional_comments}
              />
            </Box>

            {/* <Box style="mb-5">
              <div>
                <p className="text-[#18243E] mb-3 font-semibold text-lg">
                  Agenda
                </p>

                <div className="flex gap-2">
                  <div className="w-9/12">
                    <p className="font-light text-sm">
                      Escoge al talento que requieres para habitar el tercer
                      paso de agenda y logística
                    </p>
                  </div>
                  <div className="w-3/12">
                    <p className="font-light text-sm">
                      {dataOrder.event_date}
                    </p>
                  </div>
                </div>
              </div>
            </Box> */}
          </div>
          <Resume
            // hasScouting={hasScouting}
            // onScoutingReview={() => setModalScoutingReview(true)}
            // onCheckinReview={() => setModalCheckinReview(true)}
            dataOrder={dataOrder}
            onRefreshStatus={refreshStatus}
          />
        </div>
      </div>
      {modalDraft && (
        <Modals.InfoModal
          title="Propuesta de equipo"
          isOpen={modalDraft}
          style="!max-w-[90%] md:!max-w-[75vw]"
          onClose={() => setModalDraft(false)}
        >
          <div className="overflow-y-auto max-h-[77vh] w-full pr-5">
            <div className="info-modal mb-5">
              <p className="font-light mb-5 text-sm">
                Selecciona una de las opciones
              </p>

              <div className="md:flex">
                <div
                  className={`${originalDraft && 'border-main-500 border-[1px]'
                    } p-4 w-full md:w-6/12`}
                >
                  <Buttons.Checkbox
                    checked={originalDraft}
                    label="Propuesta"
                    onChange={onChange}
                  />
                  <p className="text-gray-400 mt-3">Selecciona una opcion</p>

                  <div className="py-5">
                    <ItemDraft />
                    <ItemDraft />
                    <ItemDraft />
                  </div>

                  <div className="bg-main-100 px-2 py-1 rounded-xl flex justify-between">
                    <p className="text-main-500 font-semibold">Total</p>
                    <p className="text-main-500 font-semibold">$0.00</p>
                  </div>
                </div>
                <div
                  className={`${!originalDraft && ' border-main-500 border-[1px]'
                    } p-4 w-full md:w-6/12`}
                >
                  <Buttons.Checkbox
                    checked={!originalDraft}
                    label="Pedido Original"
                    onChange={onChange}
                  />
                  <p className="text-gray-400 mt-3">Selecciona una opcion</p>

                  <div className="py-5">
                    <ItemDraft />
                    <ItemDraft />
                    <ItemDraft />
                  </div>

                  <div className="bg-main-100 px-2 py-1 rounded-xl flex justify-between">
                    <p className="text-main-500 font-semibold">Total</p>
                    <p className="text-main-500 font-semibold">$0.00</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="comments-team">
              <p className="font-semibold mb-5 text-sm">Observaciones</p>

              <div className="comments">
                <div className="bg-gray-200 px-4 py-2 rounded-xl">
                  <div className="flex gap-2 items-center">
                    <OptimizedImage
                      className="card-image w-[50px] h-[50px] rounded-full object-cover"
                      src={ImageProfile}
                      alt="sign-up"
                      loading="lazy"
                      blur
                    />
                    <p className="font-semibold text-sm">Equipo de montaje</p>
                  </div>
                  <p className="text-xs mt-2">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed
                    do eiusmod tempor incididunt ut labore et dolore magna
                    aliqua. Ut enim ad minim veniam, quis nostrud exercitation
                    ullamco laboris nisi ut aliquip ex ea commodo consequat.
                    Duis aute irure dolor in reprehenderit in voluptate velit
                    esse cillum dolore eu fugiat nulla pariatur.
                  </p>
                </div>
              </div>
            </div>
            {!originalDraft && (
              <div className="bg-yellow-100 mt-5 rounded-lg p-4">
                <p>Descargo de responsabilidad</p>
                <p>
                  Si decides continuar con el pedido original, confirmas que
                  estas de acuerdo con continuar con equipo que probablemente no
                  sea el mas optimo para las condiciones y el lugar del evento.
                </p>
              </div>
            )}
          </div>
          <div className="w-full pt-4">
            <div className="flex justify-end">
              <div className="flex gap-2">
                <Buttons.OutlineButton
                  className="border-[1px] !border-[#000000c5] !px-5"
                  type="button"
                  onClick={() => setModalDraft(false)}
                >
                  <span className="text-black">Cancelar</span>
                </Buttons.OutlineButton>
                <Buttons.DefaultButton
                  className="!bg-[#36DCDC] !px-5"
                  type="button"
                  onClick={() => {
                    setModalDraft(false)
                    setModalDraftConfirmed(true)
                  }}
                >
                  <span className="text-[#023939]">Guardar</span>
                </Buttons.DefaultButton>
              </div>
            </div>
          </div>
        </Modals.InfoModal>
      )}
      {modalDraftConfirmed && (
        <Modals.InfoModal
          title=""
          isOpen={modalDraftConfirmed}
          onClose={() => setModalDraftConfirmed(false)}
        >
          <OptimizedImage
            className="card-image block mx-auto"
            src={Checked}
            priority={true}
            blur={true}
            loading="lazy"
          />
          <div className="info-modal mb-5 -mt-20">
            <p className="text-4xl font-semibold mb-5 text-center">
              Propuesta guardada
            </p>
            <p className="text-gray-400 mb-5 text-md text-center">
              Cuando tu evento este activo, podras revisar el estado del
              montaje.
            </p>
          </div>

          <div className="w-full pt-4">
            <div className="flex justify-end">
              <div className="flex gap-2 w-full justify-center">
                <Buttons.OutlineButton
                  className="border-[1px] !border-[#000000c5] !px-5"
                  type="button"
                  onClick={() => navigate('/musics')}
                >
                  <span className="text-black">Cerrar</span>
                </Buttons.OutlineButton>
                <Buttons.OutlineButton
                  className="border-[1px] !border-[#000000c5] !px-5"
                  type="button"
                  onClick={() => navigate('/musics')}
                >
                  <span className="text-[#023939]">Descargar una copia</span>
                </Buttons.OutlineButton>
              </div>
            </div>
          </div>
        </Modals.InfoModal>
      )}
      {modalCancel && (
        <Modals.InfoModal
          title=""
          isOpen={modalCancel}
          onClose={() => setModalCancel(false)}
        >
          <div className="info-modal mb-5">
            <p className="text-4xl font-semibold mb-5 text-center text-[red]">
              Cancelando evento
            </p>
            <p className="mb-5 text-md">
              Recuerda lo siguiente para cancelar:
            </p>
            <ul className="text-gray-400">
              <li>Gratis: Cancelación antes de scouting.</li>
              <br />
              <li>10%: Cancelación después de scouting pero antes de confirmar talento.</li>
              <br />
              <li>25%: Cancelación después de confirmar disponibilidad de talento.</li>
              <br />
              <li>50%: Cancelación con orden confirmada hasta 7 días antes del evento.</li>
              <br />
              <li>80%: Cancelación en los 7 días previos al evento.</li>
              <br />
              <li>100%: Dentro de las 24h previas o durante el evento.</li>
            </ul>
          </div>

          <div className="w-full pt-4">
            <div className="flex justify-end">
              <div className="flex gap-2 w-full justify-center">
                <Buttons.OutlineButton
                  className="border-[1px] !border-[#000000c5] !px-5"
                  type="button"
                  onClick={() => {
                    setModalCancel(false)
                  }}
                >
                  <span className="text-black">Cerrar</span>
                </Buttons.OutlineButton>
                <Buttons.OutlineButton
                  className="border-[1px] !border-[#000000c5] !px-5"
                  type="button"
                  onClick={async () => {
                    await cancelOrder()
                    setModalCancel(false)
                    window.location.reload()
                  }}
                >
                  <span className="text-[#023939]">Cancelar</span>
                </Buttons.OutlineButton>
              </div>
            </div>
          </div>
        </Modals.InfoModal>
      )}
      {/* Modal de notificación */}
      <ModalClosed
        isOpen={modalClosed}
        onClose={() => setModalClosed(false)}
      />
      <ModalMusicianConfirm
        isOpen={modalMusicianConfirm}
        onClose={() => {
          setModalMusicianConfirm(false)
          searchParams.delete('view')
          setSearchParams(searchParams)
        }}
      />
    </div>
  )
}

export default Order

