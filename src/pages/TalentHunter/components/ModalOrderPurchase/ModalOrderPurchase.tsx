import { Buttons, Inputs, Modals, OptimizedImage } from '@/components'
// import Gallery from '@assets/images/band.webp'
/* import Gallery2 from '@assets/images/ambientacion-musical.webp' */
/* import Concept from './components/Concept' */
import { useEffect, useState } from 'react'
import { CategoryMusic, Equipments } from '../../hooks/useStudent'
import useEventTypeClient from '@/pages/SignupClient/components/EventTypeClient/hooks/useEventTypeClient'
import { useNavigate } from 'react-router-dom'
import { SelectOption } from '@/types/inputProps.model'
import { api } from '@/services/apiService'

interface PropsModalOrderPurchase {
  modalActive: boolean
  setModalActive: (value: boolean) => void
  categoryMusic: CategoryMusic[]
  equipments: Equipments[]
  removeCategory: (category: CategoryMusic) => void
  removeEquipments: (equipments: Equipments) => void
  allCategories: CategoryMusic[]
  allEquipments: Equipments[]
  addCategory: (category: CategoryMusic) => void
  addEquipment: (equipment: Equipments) => void
}
/* interface Root {
  id: number
  title: string
  children: Children[]
} */

/* interface Children {
  id: number
  name: string
} */

export interface ItemPropsConceptData {
  id: number
  title: string
  date: string
  img: string
  concept: string
  type: string
}

/* const LISTS_INFO_FILTERS: Root[] = [
  {
    id: 1,
    title: 'Tipo de servicio',
    children: [
      {
        id: 1,
        name: 'Ambientación musical'
      }
    ]
  },
  {
    id: 2,
    title: 'Tipo de musico',
    children: [
      {
        id: 1,
        name: 'Ensamble temático específico | Mariachis'
      }
    ]
  },
  {
    id: 3,
    title: 'Concepto a ejecutar',
    children: [
      {
        id: 1,
        name: 'Fashion Beats'
      }
    ]
  },
  {
    id: 4,
    title: 'Estilo músical de concepto',
    children: [
      {
        id: 1,
        name: 'Electrónica'
      },
      {
        id: 2,
        name: 'Jazz'
      },
      {
        id: 3,
        name: 'Acústica'
      },
      {
        id: 4,
        name: 'Rock'
      }
    ]
  },
  {
    id: 5,
    title: 'Disponibilidad geográfica',
    children: [
      {
        id: 1,
        name: 'Local | 3km a la redonda de tu ubicación'
      }
    ]
  },
  {
    id: 6,
    title: 'Nivel intersado',
    children: [
      {
        id: 1,
        name: 'Intermedio'
      },
      {
        id: 2,
        name: 'Alto nivel'
      }
    ]
  },
  {
    id: 7,
    title: 'Presentación del artista',
    children: [
      {
        id: 1,
        name: 'Formal'
      },
      {
        id: 2,
        name: 'Casual'
      },
      {
        id: 3,
        name: 'Energético'
      },
      {
        id: 4,
        name: 'Interactivo'
      }
    ]
  },
  {
    id: 8,
    title: 'Instrumentos específicos',
    children: [
      {
        id: 1,
        name: 'Guitarra'
      },
      {
        id: 2,
        name: 'Saxofón'
      },
      {
        id: 3,
        name: 'Bateria'
      }
    ]
  },
  {
    id: 9,
    title: 'Tipo del evento',
    children: [
      {
        id: 1,
        name: 'Corporativo | 100 asistentes'
      }
    ]
  }
] */

const ModalOrderPurchase = ({
  modalActive,
  setModalActive,
  categoryMusic,
  equipments,
  removeCategory,
  removeEquipments,
  allCategories = [],
  allEquipments = [],
  addCategory,
  addEquipment
}: PropsModalOrderPurchase) => {
  const [count, setCount] = useState<number>(1)
  const [event, setEvent] = useState<number>(0)
  const [countMusicians, setCountMusicians] = useState<number>(0)
  const [objectEvent, setObjectEvent] = useState<{ label: string, value: string | number } | null>()
  const [minBudget, setMinBudget] = useState<number>(0)
  const [maxBudget, setMaxbudget] = useState<number>(100)
  const { eventTypesClient } = useEventTypeClient()
  const navigate = useNavigate()
  const handleCountMusician = async () => {
    try {
      const params = new URLSearchParams()
      categoryMusic.map(item => params.append('categories', item.id.toString()))
      const response = await api.get<{ musicians: number }>(`/musicians/count?${params.toString()}`)
      setCountMusicians(response.data.musicians)
    } catch (error) {
      console.error(error)
    }
  }
  useEffect(() => {
    handleCountMusician()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [JSON.stringify(categoryMusic)])
  return (
    <Modals.InfoModal
      title="Detalles de orden de compra - contratación de músico"
      isOpen={modalActive}
      onClose={() => setModalActive(false)}
      style="!max-w-[90%] md:!max-w-[50%] !max-h-[95%] !py-1 overflow-y-scroll"
    >
      <p className="text-sm mb-5">
        Delimita los siguientes elementos para tu orden de compra
      </p>

      <div className="flex flex-col md:flex-row">
        <div className="w-full pr-0 md:pr-5 border-gray-300 py-2">
          <div className="bg-gray-100 p-2 mb-2">
            <p>Contrata un musico</p>
          </div>
          <div className="flex gap-2 my-5 justify-between items-center">
            <p className="font-bold">Selecciona Categorías musicales</p>
            <p className="font-semibold text-main-500 text-xs">
              • {categoryMusic.length} Seleccionadas
            </p>
          </div>
          <div className="flex flex-wrap min-h-[120px] gap-4 border-[1px] border-main-500 rounded-lg px-4 py-2 mt-2 bg-main-50">
            {categoryMusic.length === 0 && <p className="text-xs text-gray-400">No has seleccionado ninguna categoría.</p>}
            {categoryMusic.map(item => (
              <div className="relative flex flex-col items-center w-28 aspect-square" key={item.id}>
                <div className="absolute z-[3] top-1 right-1 size-5 flex justify-center items-center bg-white rounded-full">
                  <button
                    onClick={() => removeCategory(item)}
                    className="text-red-500 font-bold"
                    aria-label="Quitar categoría"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4">
                      <path fillRule="evenodd" d="M10 8.586l4.95-4.95a1 1 0 111.414 1.414L11.414 10l4.95 4.95a1 1 0 01-1.414 1.414L10 11.414l-4.95 4.95a1 1 0 01-1.414-1.414L8.586 10l-4.95-4.95A1 1 0 115.05 3.636L10 8.586z" clipRule="evenodd" />
                    </svg>
                  </button>
                </div>
                <div className="absolute z-[1] top-0 right-0 left-0 bottom-0 size-full">
                  <OptimizedImage
                    className="w-full h-full object-cover rounded"
                    src={item.image}
                    alt={item.name}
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

          <div className="mt-4">
            <div className="flex items-center gap-2 mb-2">
              <p className="text-xs font-semibold">Agregar categorías musicales</p>
            </div>
            <div className="flex flex-wrap gap-2 max-h-40 overflow-y-auto border p-1 bg-gray-100">
              {allCategories
                .filter(cat => !categoryMusic.find(c => c.id === cat.id))
                .map(cat => (
                  <div
                    key={cat.id}
                    role="button"
                    tabIndex={0}
                    onClick={() => addCategory(cat)}
                    onKeyDown={() => addCategory(cat)}
                    className="relative border rounded-lg flex flex-col items-center w-24 bg-white aspect-[1/1]"
                  >
                    <div className="absolute z-[1] top-0 right-0 left-0 bottom-0 size-full">
                      <OptimizedImage
                        className="w-full h-full object-cover rounded"
                        src={cat.image}
                        alt={cat.name}
                        loading="lazy"
                        blur
                      />
                    </div>
                    <div className='relative z-[2] p-1 text-center leading-[1.1] flex justify-center items-center size-full bg-black/50 rounded-lg'>
                      <span className="text-xs text-white">{cat.name}</span>
                    </div>
                  </div>
                ))}
            </div>
          </div>

          <div className="mt-2">
            <p className="text-gray-500 text-sm mb-2">
              Para contratar un musico, es necesario que lo asignes a un
              concepto.
            </p>
            {/* <Inputs.Text label="Buscar..." name="name" onChange={() => null} /> */}

            {/* <div className="mt-2 pb-2 border-b-[1px] border-gray-200 h-[40vh] overflow-y-auto pr-4 scrollbar scrollbar-thumb-blue-500 scrollbar-track-gray-100">
              {(items as []).map((item: ItemPropsConceptData) => (
                <Concept
                  key={item.id}
                  id={item.id}
                  concept={item.type}
                  date={item.date}
                  img={item.img}
                  title={item.title}
                  type={item.concept}
                />
              ))}
            </div> */}

            <div className="mt-2">
              <p className="font-bold mb-5">Tipo de evento</p>
              <Inputs.Select
                value={event.toString()}
                label="Selecciona una opción"
                id="country"
                name="event"
                options={eventTypesClient.map(item => ({
                  label: item.name,
                  value: item.id.toString()
                }))}
                onSelectChange={(data) => {
                  setEvent(parseInt(data.value as string))
                  setObjectEvent(data as SelectOption)
                }}
                selectedValue={objectEvent || undefined}
              />
            </div>

            <div className="mt-5">
              <p className="font-bold mb-5">
                Detalles de grupo musical determinado
              </p>
              <Inputs.Select
                label="Cantidad de grupos musicales"
                id="country"
                name="country"
                options={[
                  { label: '1', value: '1' },
                  { label: '2', value: '2' },
                  { label: '3', value: '3' }
                ]}
                onSelectChange={(data) => {
                  setCount(parseInt(data.value as string))
                }}
                selectedValue={{
                  label: count.toString(),
                  value: count.toString()
                }}
              />
            </div>
            {/* <div className="mt-5 pb-5 border-b-[1px] border-gray-200">
              <div className="flex gap-2 mb-5 justify-between items-center">
                <p className="font-bold">Estilo musical</p>
                <p className="font-semibold text-main-500 text-xs">
                  • 5 Seleccionados
                </p>
              </div>
              <Inputs.MultiSelect
                selectedValues={[]}
                label="Selecciona una o varias opciones"
                id="country"
                name="country"
                options={[
                  { label: 'Electronica', value: 'MX' },
                  { label: 'Jazz', value: 'CO' },
                  { label: 'Acustica', value: 'AR' }
                ]}
                onSelectChange={() => null}
              />
            </div> */}
            <div className="mt-5 pb-5 border-b-[1px] border-gray-200">
              <div className="flex gap-2 mb-5 justify-between items-center">
                <p className="font-bold">Selecciona servicios adicionales</p>
                <p className="font-semibold text-main-500 text-xs">
                  • {equipments.length} Seleccionados
                </p>
              </div>
              <div className="flex flex-wrap min-h-[120px] gap-4 border-[1px] border-main-500 rounded-lg px-4 py-2 mt-2 bg-main-50">
                {equipments.map(item => (
                  <div className="relative flex flex-col items-center w-28 aspect-square" key={item.id}>
                    <div className="absolute z-[3] top-1 right-1 size-5 flex justify-center items-center bg-white rounded-full">
                      <button
                        onClick={() => removeEquipments(item)}
                        className="text-red-500 font-bold"
                        aria-label="Quitar categoría"
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4">
                          <path fillRule="evenodd" d="M10 8.586l4.95-4.95a1 1 0 111.414 1.414L11.414 10l4.95 4.95a1 1 0 01-1.414 1.414L10 11.414l-4.95 4.95a1 1 0 01-1.414-1.414L8.586 10l-4.95-4.95A1 1 0 115.05 3.636L10 8.586z" clipRule="evenodd" />
                        </svg>
                      </button>
                    </div>
                    <div className="absolute z-[1] top-0 right-0 left-0 bottom-0 size-full">
                      <OptimizedImage
                        className="w-full h-full object-cover rounded"
                        src={item.image}
                        alt={item.name}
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
              <div className="mt-4">
                <p className="text-xs font-semibold mb-2">Agregar equipos de sonido</p>
                <div className="flex flex-wrap gap-2 max-h-40 overflow-y-auto">

                  {allEquipments
                    .filter(eq => !equipments.find(e => e.id === eq.id))
                    .map(eq => (
                      <div
                        key={eq.id}
                        role="button"
                        tabIndex={0}
                        onClick={() => addEquipment(eq)}
                        onKeyDown={() => addEquipment(eq)}
                        className="relative border rounded-lg flex flex-col items-center w-24 bg-white aspect-[1/1]"
                      >
                        <div className="absolute z-[1] top-0 right-0 left-0 bottom-0 size-full">
                          <OptimizedImage
                            className="w-full h-full object-cover rounded"
                            src={eq.image}
                            alt={eq.name}
                            loading="lazy"
                            blur
                          />
                        </div>
                        <div className='relative z-[2] p-1 text-center leading-[1.1] flex justify-center items-center size-full bg-black/50 rounded-lg'>
                          <span className="text-xs text-white">{eq.name}</span>
                        </div>
                      </div>
                    ))}
                </div>
              </div>
            </div>
            <div className="mt-5 pb-5 border-b-[1px] border-gray-200">
              <p className="font-bold mb-2">Presupuesto</p>

              <div className="flex gap-4">
                <Inputs.Text
                  label="Min.($ USD)"
                  id="min_budget"
                  name="min_budget"
                  value={minBudget}
                  onChange={(e) => {
                    setMinBudget(parseFloat(e.currentTarget.value))
                  }}
                  // error={formik.errors.min_budget}
                  type="number"
                  min={1}
                />
                <Inputs.Text
                  label="Max.($ USD)"
                  id="max_budget"
                  name="max_budget"
                  value={maxBudget}
                  onChange={(e) => {
                    setMaxbudget(parseFloat(e.currentTarget.value))
                  }}
                  // error={formik.errors.max_budget}
                  type="number"
                  min={2}
                />
              </div>
            </div>
            {/* <div className="mt-5 pb-5 border-b-[1px] border-gray-200">
              <div>
                <p className="font-bold mb-2">Tipo de evento</p>
                <Inputs.Date
                  label="Fecha del evento"
                  onChange={() => null}
                  value={new Date()}
                  // error={formik.errors.event_date}
                  lockPastDates
                />
              </div>
              <div className="flex gap-4 my-4">
                <Buttons.RadioButton
                  label="Evento en interior"
                  checked={true}
                  onChange={() => null}
                />
                <Buttons.RadioButton
                  label="Evento en exterior"
                  checked={false}
                  onChange={() => null}
                />
              </div>
              <div>
                <p className="font-bold mb-2">Duración del evento</p>
                <Inputs.Select
                  label="Selecciona una opción"
                  id="country"
                  name="country"
                  options={[
                    { label: '3-4  horas', value: 'MX' },
                    { label: '2-3 horas', value: 'CO' }
                  ]}
                  onSelectChange={() => null}
                />
              </div>
            </div> */}
          </div>
        </div>
        {/* <div className="w-1/2 pl-5 py-2 ">
          <div className="border-b-[1px] border-gray-200 pb-5">
            <p className="text-md font-semibold mb-2">Filtros seleccionados</p>
            <p className="text-xs text-gray-500 mb-6">
              Aquí verás los filtros que has ido seleccionando
            </p>

            {(LISTS_INFO_FILTERS as []).map((item: Root) => (
              <div className="mt-3" key={item?.id}>
                <p className="text-md mb-2">{item?.title}</p>
                <ul className="list-disc ml-5">
                  {item.children.map((i) => (
                    <li className="text-xs text-gray-500" key={i.id}>
                      {i.name}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div> */}
      </div>
      <div className="w-full">
        <div className="flex flex-wrap justify-between items-center">
          <p>
            Resultados encontrados: <span className="font-bold">
              {countMusicians}
            </span>
          </p>
          <div className="flex gap-2">
            <Buttons.OutlineButton
              className="border-[1px] !border-[#000000c5] !px-5"
              type="button"
              onClick={() => setModalActive(false)}
            >
              <span className="text-black">Cancelar</span>
            </Buttons.OutlineButton>
            <Buttons.DefaultButton
              className="!bg-[#36DCDC] !px-5"
              type="button"
              onClick={() => {
                if (categoryMusic.length > 0 && event) {
                  const params = new URLSearchParams()
                  categoryMusic.forEach(item => {
                    params.append('category', item.id.toString())
                  })
                  params.append('event', event.toString())
                  params.append('minbudget', minBudget.toString())
                  params.append('maxbudget', maxBudget.toString())
                  equipments.forEach(item => {
                    params.append('equipments', item.id.toString())
                  })
                  params.append('path', 'artist')
                  if (minBudget >= 0 && minBudget < maxBudget) {
                    navigate(`/signup-client?${params.toString()}`)
                  } else {
                    alert('Por favor corregir el presupuesto')
                  }
                  return
                } else if (equipments.length > 0 && event) {
                  const params = new URLSearchParams()
                  categoryMusic.forEach(item => {
                    params.append('category', item.id.toString())
                  })
                  params.append('event', event.toString())
                  params.append('minbudget', minBudget.toString())
                  params.append('maxbudget', maxBudget.toString())
                  equipments.forEach(item => {
                    params.append('equipments', item.id.toString())
                  })
                  params.append('path', 'soundequipment')
                  if (minBudget >= 0 && minBudget < maxBudget) {
                    navigate(`/signup-client?${params.toString()}`)
                  } else {
                    alert('Por favor corregir el presupuesto')
                  }
                  return
                }
                alert('Verifique todos los campos')
              }}
            >
              <span className="text-[#023939]">Continuar</span>
            </Buttons.DefaultButton>
          </div>
        </div>
      </div>
    </Modals.InfoModal>
  )
}

export default ModalOrderPurchase
