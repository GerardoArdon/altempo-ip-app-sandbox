import { useEffect, useState } from 'react'
import Icon3 from '@assets/icons/award.svg?react'
import Icon2 from '@assets/icons/crown.svg?react'
import Icon1 from '@assets/icons/laurel-wreath.svg?react'

import { Buttons, Inputs, Loader } from '@/components'
import { ResultsSimpleApiResponse, SelectOption } from '@/types'
import CardEvent from '../components/CardEvent'
import {
  PropsAmbienceType,
  PropsDataEventGoals,
  PropsMusicGenre
} from '../hooks/useEventDetailsClient'
import ItemSlider from './ItemSlider'
import { MultiSelect } from '@/components/Inputs'
import { Order } from '@/pages/Order/hooks/useOrder'

interface PropsFormEventDetailsClient {
  data: ResultsSimpleApiResponse[]
  formik: any
  activeId: number | null
  dataEventGoals: PropsDataEventGoals[]
  loadingEventGoals: boolean
  dataAmbienceTypes: PropsAmbienceType[]
  loadingAmbienceTypes: boolean
  dataMusicalGenres: PropsMusicGenre[]
  setActiveId: (id: number) => void
  dataOrder?: Order
}

const FormEventDetailsClient = ({
  data,
  formik,
  activeId,
  dataEventGoals,
  loadingEventGoals,
  dataAmbienceTypes,
  loadingAmbienceTypes,
  dataMusicalGenres,
  setActiveId,
  dataOrder
}: PropsFormEventDetailsClient) => {
  const [infoCardActived, setInfoCardActived] = useState<string | null>(null)
  const [selectedGenres, setSelectedGenres] = useState<SelectOption[]>([])

  const handleToggleField = (
    field: 'event_goal' | 'ambiance_type',
    id: number
  ) => {
    const isAlreadySelected = formik.values[field] === id

    formik.setFieldValue(field, isAlreadySelected ? 0 : id)
  }

  useEffect(() => {
    // generos musicales
    const dataGenres = formik.getFieldProps('music_genre_tags')
    if (dataGenres) {
      setSelectedGenres(dataGenres.value)
    }
  }, [])

  useEffect(() => {
    if (dataOrder) {
      setActiveId(dataOrder.event_goal.customer_lifecycle.id)
      setInfoCardActived(dataOrder.event_goal.customer_lifecycle.name)
    }
  }, [JSON.stringify(data)])

  return (
    <div className="w-full">
      <div className="configs-container">
        <h2>Configuraciones</h2>
        <h4>Áreas (perfiles):</h4>
        <p>
          Estos son tus objetivos seleccionados, puedes seleccionar otros en
          cualquier momento :
        </p>
      </div>

      <div className="flex-none md:flex columns-1 md:columns-3 gap-4">
        {(data ?? []).map((card: ResultsSimpleApiResponse) => {
          const { id, name, description } = card
          return (
            <CardEvent
              key={id}
              id={id}
              icon={id === 2 ? <Icon1 /> : id === 4 ? <Icon2 /> : <Icon3 />}
              name={name}
              description={description}
              active={id === activeId}
              onSelect={() => {
                setActiveId(id)
                setInfoCardActived(name)
                handleToggleField('event_goal', 0)
              }}
            />
          )
        })}
      </div>
      <hr className="mt-5" />

      <div className="configs-container mt-5">
        <h4>Cambia tus objetivos:</h4>
        <p>
          Estos son tus objetivos seleccionados, puedes seleccionar otros en
          cualquier momento :
        </p>
      </div>

      <div className="mt-5">
        {infoCardActived && (
          <p className="font-bold">
            Selecciona los objetivos específicos que buscas lograr bajo la
            vertical de <span className="text-main-500">{infoCardActived}</span>
          </p>
        )}

        <div className="mt-4 flex gap-4 flex-col">
          {activeId !== null && loadingEventGoals ? (
            <Loader loading={loadingEventGoals} />
          ) : activeId !== null ? (
            (dataEventGoals ?? []).map((event: PropsDataEventGoals) => {
              const isChecked = formik.values.event_goal === event.id

              if (!event.allow_custom_message) {
                return (
                  <Buttons.RadioButton
                    key={event.id}
                    label={event.description}
                    checked={isChecked}
                    onChange={() => handleToggleField('event_goal', event.id)}
                  />
                )
              } else {
                return (
                  <div key={event.id}>
                    <Buttons.RadioButton
                      label="Otro"
                      checked={isChecked}
                      onChange={() => handleToggleField('event_goal', event.id)}
                    />
                    <Inputs.Text
                      label="Especifícanos"
                      name="otherEvent"
                      value={formik.values.other}
                      onChange={formik.handleChange}
                      error={formik.errors.other}
                      className="w-full md:!w-1/2 lg:!w-1/3"
                    />
                  </div>
                )
              }
            })
          ) : null}
          {activeId && formik.values.event_goal === 0 && (
            <span className="text-[red] mt-2 text-xs">
              Selecciona algún objetivo específico es un campo obligatorio
            </span>
          )}
        </div>
      </div>

      <div className="mt-5">
        <p className="font-bold">Ambiente deseado</p>
        <p className="text-[#888FA8]">
          Selecciona la sensación que deseas transmitir en tu evento
        </p>

        <div className="flex w-[90vw] md:w-[70vw] flex-col ">
          <div className="overflow-x-auto scrollbar-force">
            <div className="flex flex-nowrap min-w-max mb-4 gap-2 mt-5">
              {loadingAmbienceTypes ? (
                <Loader loading={loadingAmbienceTypes} />
              ) : (
                (dataAmbienceTypes as []).map((data: PropsAmbienceType) => {
                  const isActive = formik.values.ambiance_type === data.id

                  return (
                    <ItemSlider
                      key={data.id}
                      checked={isActive}
                      image={data.image}
                      onChange={() =>
                        handleToggleField('ambiance_type', data.id)
                      }
                      title={data.name}
                    />
                  )
                })
              )}
            </div>
          </div>

          {formik.values.ambiance_type === 0 && (
            <span className="text-[red] mt-2 text-xs">
              Selecciona un ambiente deseado es un campo obligatorio
            </span>
          )}
        </div>
      </div>

      <div className="mt-5">
        <p className="font-bold">¿Qué estilos musicales de preferencia?</p>
        <p className="text-[#888FA8]">Indícanos que estilo prefieres</p>

        <MultiSelect
          label="Géneros musicales"
          options={(dataMusicalGenres ?? []).map((genre) => ({
            value: genre.id,
            label: genre.name
          }))}
          selectedValues={selectedGenres}
          onSelectChange={(option) => {
            setSelectedGenres(option)
            formik.setFieldValue('music_genre_tags', option)
          }}
          value={formik.values.music_genre_tags}
          error={formik.errors.music_genre_tags}
        />
      </div>

      <div className="mt-5">
        <p className="font-bold">
          ¿Tiene requisitos específicos para el repertorio o la actuación?
        </p>
        <div className="flex mt-2 gap-4 flex-col">
          <Buttons.RadioButton
            label="Si"
            checked={formik.values.has_specific_requirements === true}
            onChange={() =>
              formik.setFieldValue('has_specific_requirements', true)
            }
          />
          <Buttons.RadioButton
            label="No"
            checked={formik.values.has_specific_requirements === false}
            onChange={() =>
              formik.setFieldValue('has_specific_requirements', false)
            }
          />
          <Inputs.TextArea
            label="Específicanos las canciones, (inclusive puedes incluir link de Spotify de canciones)"
            name="specific_requirements"
            className="input-text-area w-full"
            value={formik.values.specific_requirements}
            rows={3}
            onValueChange={(value) =>
              formik.setFieldValue('specific_requirements', value)
            }
            error={formik.errors.specific_requirements}
          />
          <p className="font-bold">Ideas de eventos de referencia (agregar)</p>
          {/* // Check this entry is necessary because this information we do not actually store */}
          <Inputs.TextArea
            label="Por ejemplo, si quieres hacer un evento basado en NY fashion week"
            name="ideas_requirements"
            className="input-text-area w-full"
            value={formik.values.ideas_requirements}
            rows={3}
            onValueChange={(value) => formik.setFieldValue('ideas_requirements', value)}
          />
        </div>
      </div>
      <hr className="mt-10" />
    </div>
  )
}
export default FormEventDetailsClient
