import { useEffect, useState } from 'react'
import cn from 'classnames'
import { useNavigate } from 'react-router-dom'
import { CommonPageProps } from '@/types'
import { api } from '@/services/apiService'
import { useAuthStore } from '@/store/authStore'
import EventsSlider from './components/EventsSlider/EventsSlider'
import {
  // Inputs,
  Loader,
  // Buttons, Pill
} from '@/components'
import OrderSlider from './components/OrderSlider/OrderSlider'
import IconFilterEvent from './components/IconFilterEvent/IconFilterEvent'
import SolistasSlider from './components/SolistasSlider/SolistasSlider'
import BandCustomizationSlider from './components/BandCustomizationSlider/BandCustomizationSlider'
import EquipmentSoundSlider from './components/EquipmentSoundSlider/EquipmentSoundSlider'
import useStudent, { CategoryMusic, Equipments } from './hooks/useStudent'
import ModalOrderPurchase from './components/ModalOrderPurchase/ModalOrderPurchase'
import styles from './styles'
import SpecificThematicSlider from './components/SpecificThematicSlider/SpecificThematicSlider'
import { handleDescriptionStatusOrder, handleShowStatusOrder, handleTitleStatusOrder } from '@/utils/labelsStatusOrders'
// import AddIcon from '@assets/icons/add.svg?react'

interface PropsLoadingSliderDataTopics {
  id: number[];
  showModalPurchaseOrder: (category: CategoryMusic) => void
  orderservices: number[]
  languages: number[]
  musicgen: number[]
  categories: CategoryMusic[]
  itemName: string
  itemId: number
}

// interface IOptions {
//   label: string;
//   value: string | number;
// }

const LoadingSliderDataTopics: React.FC<PropsLoadingSliderDataTopics> = (props) => {
  const [data, setData] = useState<CategoryMusic[]>([])
  const [loading, setLoading] = useState<boolean>(true)
  const getData = async () => {
    try {
      setLoading(true)
      const params = new URLSearchParams()
      props.id.forEach(item => params.append('topic_ids', item.toString()))
      props.orderservices.forEach(item => params.append('orderservices', item.toString()))
      props.languages.forEach(item => params.append('language_ids', item.toString()))
      props.musicgen.forEach(item => params.append('genre_musics', item.toString()))
      const response = await api.get<{ results: CategoryMusic[] }>(
        `/category/music/?${params.toString()}`
      )
      setData(response.data.results.filter((obj, index, self) =>
        index === self.findIndex((o) => o.id === obj.id)
      ))
    } catch (error) {
      console.error(error)
    }
    setLoading(false)
  }
  useEffect(() => {
    getData()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [JSON.stringify(props.id), JSON.stringify(props.orderservices)])
  
  if (!data.length && !loading) {
    return null
  }
  
  let content
  if (loading) {
    content = <Loader loading={loading} />
  } else {
    content = data.length === 3 ? (
      <SpecificThematicSlider
        data={data.map(item => ({
          id: item.id,
          image: item.image,
          name: item.name,
          tag: props.categories.find(item2 => item.id === item2.id) ? 'Seleccionado' : '',
          typeMusic: item.reference
        }))}
        showModalPurchaseOrder={(id) => {
          const category = data.find(item => item.id === id)
          if (category) {
            props.showModalPurchaseOrder(category)
          }
        }}
      />
    ) : (
      <SolistasSlider
        data={data.map(item => ({
          id: item.id,
          image: item.image,
          name: item.name,
          tag: props.categories.find(item2 => item.id === item2.id) ? 'Seleccionado' : '',
          typeMusic: item.reference
        }))}
        showModalPurchaseOrder={(id) => {
          const category = data.find(item => item.id === id)
          if (category) {
            props.showModalPurchaseOrder(category)
          }
        }}
      />
    )
  }
  
  return (
    <div key={`id-${props.itemId}`} className="border-[1px] border-[#dedede] rounded-xl px-4 pt-4 pb-8 mt-5 mb-5">
      <div className="flex justify-between flex-wrap">
        <h3 className="font-medium text-xl mb-5">
          {props.itemName}
        </h3>
      </div>
      {content}
    </div>
  )
}

const Student: React.FC<CommonPageProps> = () => {
  const { user } = useAuthStore()
  const [orderservices, setOrderServices] = useState<number[]>([])
  // const [languagesFilter, setLanguagesFilter] = useState<number[]>([])
  // const [genMusic, setGenMusic] = useState<number[]>([])
  const languagesFilter: number[] = []
  const genMusic: number[] = []
  const [categoryMusic, setCategoryMusic] = useState<CategoryMusic[]>([])
  const [allCategories, setAllCategories] = useState<CategoryMusic[]>([])
  // Cargar todas las categorías musicales al montar el componente
  useEffect(() => {
    const fetchAllCategories = async () => {
      try {
        const response = await api.get<{ results: CategoryMusic[] }>(`/category/music/`)
        setAllCategories(response.data.results)
      } catch (error) {
        console.error('Error cargando categorías musicales', error)
      }
    }
    fetchAllCategories()
  }, [])
  const [selectedEquipment, setSelectedEquipments] = useState<Equipments[]>([])
  const AddCategoryMusic = async (category: CategoryMusic) => {
    const categories = categoryMusic.map(item => item)
    const exists = categoryMusic.find(item => item.id === category.id)
    if (!exists) {
      categories.push(category)
      setCategoryMusic(categories.map(item => item))
    } else {
      const newarray = categories.filter(item => item.id !== exists.id)
      setCategoryMusic(newarray)
    }
  }
  const AddEquipments = async (equipment: Equipments) => {
    const data = selectedEquipment.map(item => item)
    const exists = selectedEquipment.find(item => item.id === equipment.id)
    if (!exists) {
      data.push(equipment)
      setSelectedEquipments(data.map(item => item))
    } else {
      const newarray = data.filter(item => item.id !== exists.id)
      setSelectedEquipments(newarray)
    }
  }
  const navigate = useNavigate()
  const {
    dataSlider,
    loadingEvents,
    loadingBands,
    modalPurchaseOrder,
    setModalPurchaseOrder,
    dataTopics,
    dataOrderServicesType,
    // dataLanguages,
    // dataGenMusic,
    dataOrders,
    equipments,
    loadingEquipment,
    loaderOrders,
    CUSTOM_BANDS_MOCK
  } = useStudent()

  const showModalPurchaseOrder = (id: number) => {
    const equipment = equipments.find(item => id === item.id)
    if (equipment) {
      AddEquipments(equipment)
      setModalPurchaseOrder(true)
    }
  }

  const showModalPurchaseOrderCategory = (id: CategoryMusic) => {
    AddCategoryMusic(id)
    setModalPurchaseOrder(true)
  }

  const goToOrderScreen = (id: string) => navigate(`/order?id=${id}`)

  return (
    <div className={cn(styles)}>
      <div className="container-student">
        <div className="header-student">
          <h1 className="text-4xl">Bienvenid@ {user?.name}</h1>
          <p className="text-lg text-[#4e535c]">
            Navega en todas las opciones dentro de Altempo y lleva el control de
            tu crecimiento como un nuevo músico para el mundo.
          </p>
        </div>
        <div className="w-full mt-5">
          <h3 className="font-semibold text-xl">
            Nuestra selección para eventos el dia de hoy
          </h3>

          {loadingEvents ? (
            <Loader className='h-[435px]' loading={loadingEvents} />
          ) : (
            <EventsSlider data={dataSlider || []} />
          )}
        </div>
        <div className="w-full">
          <div className="flex justify-between flex-wrap">
            <h3 className="font-medium text-xl">Ordenes activas</h3>
            {/* <Buttons.TextButton type="button" onClick={goToOrderScreen}>
              <span className="paragraph-base text-main-500">Ver todos</span>
            </Buttons.TextButton> */}
          </div>

          <div className="orders-slider flex flex-nowrap overflow-x-auto w-[90vw] sm:w-[93vw] md:w-[90vw] lg:w-[65vw] xl:w-[1000px] 2xl:w-[72vw]">
            {
              loaderOrders ? (
                <Loader loading />
              ) : (
                <OrderSlider
                  data={dataOrders.map(item => ({
                    date: item.event_date,
                    description: item.event_type?.description,
                    id: item.id,
                    location: item.event_address,
                    status: item.status,
                    tag: item.event_type?.name,
                    title: item.order_number,
                    showStatus: handleShowStatusOrder(item.status),
                    titleStatus: handleTitleStatusOrder(item.status),
                    descriptionStatus: handleDescriptionStatusOrder(item.status)
                  }))}
                  goToOrderScreen={goToOrderScreen}
                />
              )
            }
          </div>
        </div>
        <div className=" w-[90vw] sm:w-[93vw] md:w-[90vw] lg:w-[65vw] xl:w-[1000px] 2xl:w-[72vw]">
          {/* <div className="flex mt-5 gap-5"> */}
          {/* <Inputs.Text label="Buscar..." name="name" onChange={() => null} /> */}
          {/* <Inputs.MultiSelect
              selectedValues={options}
              label="Buscar..."
              id="name"
              name="name"
              options={[
                ...dataGenMusic.map(item => ({
                  label: item.name,
                  value: item.id.toString()
                })),
                ...dataLanguages.map(item => ({
                  label: item.name,
                  value: item.id.toString()
                }))
              ]}
              onSelectChange={(selected) => {
                setOptions(selected)
                const newArrayLanguages: number[] = []
                const newArrayMusicalGen: number[] = []
                selected.forEach(item => {
                  const lang = dataLanguages.find(item2 => item2.id.toString() === item.value)
                  if (lang) {
                    newArrayLanguages.push(lang.id)
                  }
                  const tag = dataGenMusic.find(item2 => item2.id.toString() === item.value)
                  if (tag) {
                    newArrayMusicalGen.push(tag.id)
                  }
                })
                setLanguagesFilter(newArrayLanguages)
                setGenMusic(newArrayMusicalGen)
              }}
            /> */}
          {/* <Buttons.DefaultButton
              className="border-[1px] border-[#000] w-48"
              onClick={() => setModalPurchaseOrder(true)}
            >
              <span>Búsqueda avanzada</span>
            </Buttons.DefaultButton> */}
          {/* </div> */}
          {/* <div className="w-full py-4 flex flex-wrap gap-3">
            <Pill name="Rock" onClick={() => { }} />
            <Pill name="Español" onClick={() => { }} />
            <Pill name="Canto" onClick={() => { }} />

            <Buttons.DefaultButton
              className="max-w-[150px] flex-1 !border-[1px] !border-[#B4BAC5]"
              onClick={() => null}
            >
              <AddIcon className="text-black" />
              <span className="font-medium">Añadir filtro</span>
            </Buttons.DefaultButton>
          </div> */}
          {/* <div className="md:flex md:mb-0 gap-5 mt-5 w-full border-b-[1px] border-[#dedede]">
            {FILTER_MOCK.map((item) => (
              <Buttons.DefaultButton
                key={item.id}
                className={`w-full md:w-fit flex-1 mb-2 ${
                  item.active
                    ? 'border-b-[2px] border-main-500 !rounded-none !pb-2 mb-2 md:!-mb-[1px]'
                    : ''
                }`}
                onClick={() => null}
              >
                <span className="font-medium">{item.name}</span>
              </Buttons.DefaultButton>
            ))}
          </div> */}
          <div className="border-[1px] border-[#dedede] rounded-xl p-4 mt-5">
            <h3 className="font-semibold mb-5">
              Servicios que necesitas para tu siguiente evento
            </h3>
            <div className="flex gap-4 justify-center">
              {dataOrderServicesType.map((item) => (
                <IconFilterEvent
                  key={item.id}
                  icon={(
                    <img src={item.image} />
                  )}
                  state={orderservices.find(id => id === item.id) ? true : false}
                  text={item.name}
                  onClick={() => {
                    if (orderservices.includes(item.id)) {
                      setOrderServices(orderservices.filter(id => id !== item.id))
                    } else {
                      setOrderServices([...orderservices, item.id])
                    }
                  }}
                />
              ))}
            </div>
          </div>
          <div className="border-[1px] border-[#dedede] rounded-xl p-4 mt-5">
            <h3 className="font-semibold text-center">
              Ensambles temáticas específicas
            </h3>
            {
              dataTopics.map(item => (
                <LoadingSliderDataTopics
                  key={`id-${item.id}`}
                  id={[item.id]}
                  itemId={item.id}
                  itemName={item.name}
                  orderservices={orderservices}
                  showModalPurchaseOrder={(category) => {
                    showModalPurchaseOrderCategory(category)
                  }}
                  languages={languagesFilter}
                  musicgen={genMusic}
                  categories={categoryMusic}
                />
              ))
            }
            <div className="border-[1px] border-[#dedede] rounded-xl px-4 pt-4 pb-8 mt-5 mb-5">
              <div className="flex justify-between flex-wrap">
                <h3 className="font-medium text-xl mb-5">
                  Personalización en composición para tu banda
                </h3>
              </div>
              {loadingBands ? (
                <Loader loading={loadingBands} />
              ) : (
                <BandCustomizationSlider data={CUSTOM_BANDS_MOCK ?? []} />
              )}
            </div>
            <div className="border-[1px] border-[#dedede] rounded-xl px-4 pt-4 pb-8 mt-5 mb-5">
              <div className="flex justify-between flex-wrap">
                <h3 className="font-medium text-xl mb-5">
                  Equipo extra que podrás requerir
                </h3>
                {/* <Buttons.TextButton
                  type="button"
                  onClick={() => null}
                  // disabled={isLoading}
                >
                  <span className="paragraph-base text-main-500">
                    Ver todos
                  </span>
                </Buttons.TextButton> */}
              </div>
              {
                loadingEquipment ? (
                  <div>
                    <Loader loading={loadingEquipment} />
                  </div>
                ) : (
                  <EquipmentSoundSlider
                    data={equipments.map(item => ({
                      id: item.id,
                      image: item.image,
                      name: item.description,
                      tag: selectedEquipment.find(item2 => item2.id === item.id) ? 'Seleccionado' : '',
                      typeMusic: item.name
                    }))}
                    showModalPurchaseOrder={(id) => {
                      showModalPurchaseOrder(id)
                    }}
                  />
                )
              }
            </div>
          </div>
        </div>
        <ModalOrderPurchase
          modalActive={modalPurchaseOrder}
          setModalActive={setModalPurchaseOrder}
          categoryMusic={categoryMusic}
          equipments={selectedEquipment}
          removeCategory={(category) => AddCategoryMusic(category)}
          removeEquipments={(equipment) => AddEquipments(equipment)}
          allCategories={allCategories}
          allEquipments={equipments}
          addCategory={AddCategoryMusic}
          addEquipment={AddEquipments}
        />
      </div>
    </div>
  )
}

export default Student
