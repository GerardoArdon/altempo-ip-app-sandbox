import { Buttons, Inputs, MapPicker } from '@/components'
import { ResultsApiResponse, SelectOption } from '@/types'
import {
  EQUIPMENT_SOUND_ENUM,
  ESTIMATED_CAPACITY,
  HOURS_EVENT,
  LOCATION_ENUM
} from '../enums'
import { PropsEquipment } from '../hooks/useSiteLogisticEvent'
import { useEffect, useState } from 'react'

type LatLng = {
  lat: number
  lng: number
}

interface PropsForm {
  formik: any
  dataModality: ResultsApiResponse[]
  loadingModality: boolean
  dataEquipment: PropsEquipment[]
  referralSources: SelectOption[]
}

const FormSiteEventClient = ({
  formik,
  dataModality,
  loadingModality,
  referralSources
}: PropsForm) => {
  const [coords, setCoords] = useState<LatLng | null>(null)

  const dataLatitude = formik.getFieldProps('latitude')
  const dataLongitude = formik.getFieldProps('longitude')

  useEffect(() => {
    formik.setFieldValue('latitude', coords?.lat)
    formik.setFieldValue('longitude', coords?.lng)
  }, [coords])

  useEffect(() => {
    if (dataLatitude && dataLongitude) {
      setCoords({
        lat: parseFloat(dataLatitude.value),
        lng: parseFloat(dataLongitude.value)
      })
    }
  }, [])


  return (
    <div className="w-full">
      <p className="font-bold">
        Selecciona la modalidad y ubicación del evento
      </p>

      <div className="w-full">
        <div className="w-full">
          <div className="flex gap-5 mt-4">
            {!loadingModality &&
              (dataModality as []).map((modality: ResultsApiResponse) => {
                const isChecked = formik.values.modality == modality.id
                return (
                  <Buttons.RadioButton
                    key={modality.id}
                    label={modality.display_name}
                    checked={isChecked}
                    onChange={() =>
                      formik.setFieldValue('modality', modality.id)
                    }
                  />
                )
              })}
          </div>
          {formik.values.modality === 0 ? (
            <p className="text-[#e64353] mt-2 text-xs">Campo requerido</p>
          ) : null}
        </div>

        <div className="md:flex gap-5 mt-4">
          <Inputs.Text
            label="Ciudad"
            id="event_city"
            name="event_city"
            className="w-full"
            value={formik.values.event_city}
            onChange={formik.handleChange}
            error={formik.errors.event_city}
          />
          <Inputs.Text
            label="Dirección del evento"
            id="event_address"
            name="event_address"
            className="w-full"
            value={formik.values.event_address}
            onChange={formik.handleChange}
            error={formik.errors.event_address}
          />
        </div>

        <div className="my-5">
          <MapPicker
            initialCenter={ (dataLatitude && dataLongitude) ? {
              lat: parseFloat(dataLatitude.value),
              lng: parseFloat(dataLongitude.value)
            } : {lat: 13.7, lng: -89.2} }
            onLocationSelect={(location) => setCoords(location)}
          />
          {formik.values.latitude === 0 || formik.values.longitude === 0 ? (
            <p className="text-[#e64353] mt-2 text-xs">
              Selecciona la ubicación del evento en el mapa es un campo
              requerido
            </p>
          ) : null}
        </div>

        <div className="border-b-[1px] border-[#dedede] mb-5 pb-5">
          <div className="flex gap-5 mt-4 ">
            <Buttons.RadioButton
              label="Al aire libre"
              checked={formik.values.venue_type === LOCATION_ENUM.outdoor}
              onChange={() =>
                formik.setFieldValue('venue_type', LOCATION_ENUM.outdoor)
              }
            />
            <Buttons.RadioButton
              label="Espacio cerrado"
              checked={formik.values.venue_type === LOCATION_ENUM.indoor}
              onChange={() =>
                formik.setFieldValue('venue_type', LOCATION_ENUM.indoor)
              }
            />
          </div>
          {formik.values.venue_type === '' ? (
            <p className="text-[#e64353] mt-2 text-xs">Campo requerido</p>
          ) : null}
        </div>

        <div className="w-full  mb-4">
          <p className="font-bold mb-4">Equipo de sonido y montaje</p>
          <div className="flex gap-2 flex-col">
            <Buttons.RadioButton
              label="Tenemos equipo propio"
              checked={
                formik.values.sound_setup === EQUIPMENT_SOUND_ENUM.own_equipment
              }
              onChange={() =>
                formik.setFieldValue(
                  'sound_setup',
                  EQUIPMENT_SOUND_ENUM.own_equipment
                )
              }
            />
            <Buttons.RadioButton
              label="Necesitamos que el profesional lleve su propio equipo"
              checked={
                formik.values.sound_setup ===
                EQUIPMENT_SOUND_ENUM.musician_provided_equipment
              }
              onChange={() =>
                formik.setFieldValue(
                  'sound_setup',
                  EQUIPMENT_SOUND_ENUM.musician_provided_equipment
                )
              }
            />
            <Buttons.RadioButton
              label="No estamos seguro, requerimos asesoria"
              checked={
                formik.values.sound_setup === EQUIPMENT_SOUND_ENUM.advice_needed
              }
              onChange={() =>
                formik.setFieldValue(
                  'sound_setup',
                  EQUIPMENT_SOUND_ENUM.advice_needed
                )
              }
            />
          </div>
          {formik.values.sound_setup === '' ? (
            <p className="text-[#e64353] mt-2 text-xs">
              El equipo de sonido y montaje es un campo requerido
            </p>
          ) : null}
        </div>

        <div className="w-full">
          <p className="font-bold mb-4">Aforo estimado</p>
          <div className="flex gap-2 flex-col">
            <Buttons.RadioButton
              label="Menos de 50"
              checked={
                formik.values.estimated_capacity ===
                ESTIMATED_CAPACITY.less_than_50
              }
              onChange={() =>
                formik.setFieldValue(
                  'estimated_capacity',
                  ESTIMATED_CAPACITY.less_than_50
                )
              }
            />
            <Buttons.RadioButton
              label="Entre 50 y 100"
              checked={
                formik.values.estimated_capacity ===
                ESTIMATED_CAPACITY['50_and_100']
              }
              onChange={() =>
                formik.setFieldValue(
                  'estimated_capacity',
                  ESTIMATED_CAPACITY['50_and_100']
                )
              }
            />
            <Buttons.RadioButton
              label="Entre 100 y 300"
              checked={
                formik.values.estimated_capacity ===
                ESTIMATED_CAPACITY['100_and_300']
              }
              onChange={() =>
                formik.setFieldValue(
                  'estimated_capacity',
                  ESTIMATED_CAPACITY['100_and_300']
                )
              }
            />
            <Buttons.RadioButton
              label="Entre 300 y 500"
              checked={
                formik.values.estimated_capacity ===
                ESTIMATED_CAPACITY['300_and_500']
              }
              onChange={() =>
                formik.setFieldValue(
                  'estimated_capacity',
                  ESTIMATED_CAPACITY['300_and_500']
                )
              }
            />
            <Buttons.RadioButton
              label="Más de 500"
              checked={
                formik.values.estimated_capacity ===
                ESTIMATED_CAPACITY.more_than_500
              }
              onChange={() =>
                formik.setFieldValue(
                  'estimated_capacity',
                  ESTIMATED_CAPACITY.more_than_500
                )
              }
            />
          </div>
          {formik.values.estimated_capacity === '' ? (
            <p className="text-[#e64353] mt-2 text-xs">
              El aforo estimado es un campo requerido
            </p>
          ) : null}
        </div>

        <div className="w-full">
          <p className="font-bold mt-4">Scouting del lugar</p>
          <p className="text-[#888FA8]">
            Necesitamos saber a detalle que dimensiones de equipo podemos
            llevar. Tomar en cuenta que debe ser al menos una semana antes del
            avento,para no aplicar costos por urgencia.
          </p>
          <div className="md:flex gap-5 mt-4">
            <Inputs.Date
              label="Fecha de la visita"
              value={formik.values.visit.visit_date}
              onChange={(newDate) =>
                formik.setFieldValue('visit.visit_date', newDate)
              }
              error={formik.errors.visit?.visit_date}
              lockPastDates
            />
            {/* <Inputs.TimePicker
              label="Hora de entrega"
              value={formik.values.visit.visit_time}
              onChange={(newDate) =>
                formik.setFieldValue('visit.visit_time', newDate)
              }
            />

            <Inputs.Text
              label="Hora de la visita"
              name="visit_time"
              value={formik.values.visit_time}
              onChange={formik.handleChange}
              error={formik.errors.visit_time}
            /> */}
          </div>
        </div>

        <div className="w-full">
          <p className="font-bold mt-4 mb-2">
            ¿Restricciones de sonido o normativas de ruido?
          </p>
          <div className="flex gap-5 mb-4">
            <Buttons.RadioButton
              label="Si"
              checked={formik.values.sound_restriction === true}
              onChange={() => formik.setFieldValue('sound_restriction', true)}
            />
            <Buttons.RadioButton
              label="No"
              checked={formik.values.sound_restriction === false}
              onChange={() => formik.setFieldValue('sound_restriction', false)}
            />
          </div>
        </div>

        {/* <div className="mt-5 items-center">
          <p className="font-bold">Equipo a solicitar</p>
          <p className="text-[#888FA8] mb-2">
            Selecciona preliminar base del equipo necesario
          </p>
          <Inputs.Select
            label="Tipo de paquete de sonido requerido"
            id="sound_package"
            name="sound_package"
            options={dataUpdated as []}
            onSelectChange={(option) =>
              formik.setFieldValue('sound_package', option)
            }
            value={formik.values.sound_package}
            error={formik.errors.sound_package}
            selectedValue={formik.values.sound_package}
          />
        </div> */}

        {/* <div className="mt-5">
          <div className="md:flex items-center mb-5 pb-5 border-b-[1px] border-gray-200">
            <div className="w-full md:w-9/12">
              <p className="font-bold">Equipo a complementario</p>
              <p className="text-[#888FA8] mb-5">
                Selecciona todo el equipo que necesitas
              </p>
            </div>
            <div className="w-full md:w-3/12 md:pl-[7%]">
              <Buttons.OutlineButton
                className="cancel-button w-full !border-[#B4BAC5]"
                type="button"
                onClick={() => null}
              >
                <span className="paragraph-base text-accent-950 font-semibold">
                  Agregar equipo
                </span>
              </Buttons.OutlineButton>
            </div>
          </div>
          {(dataEquipment as []).map((equipment: PropsEquipment) => {
            return (
              <SystemSound
                image={equipment.image ?? ''}
                system={equipment.name}
              />
            )
          })}
        </div> */}

        <div className="w-full mt-5">
          <p className="font-bold mt-4">Agenda y concurrencia del evento</p>
          <Inputs.Date
            label="Fecha del evento"
            onChange={(value) => formik.setFieldValue('event_date', value)}
            value={formik.values.event_date}
            error={formik.errors.event_date}
            lockPastDates
          />
        </div>

        <div className="w-full mt-5 border-b-[1px] border-[#dedede] mb-5 pb-5">
          <p className="font-bold mb-4">Duración del evento</p>
          <div className="flex gap-2 flex-col">
            <Buttons.RadioButton
              label="Menos de 1 hora"
              checked={formik.values.event_duration === HOURS_EVENT.one_hour}
              onChange={() =>
                formik.setFieldValue('event_duration', HOURS_EVENT.one_hour)
              }
            />
            <Buttons.RadioButton
              label="1 - 2 horas"
              checked={
                formik.values.event_duration === HOURS_EVENT.one_and_two_hours
              }
              onChange={() =>
                formik.setFieldValue(
                  'event_duration',
                  HOURS_EVENT.one_and_two_hours
                )
              }
            />
            <Buttons.RadioButton
              label="3 - 4 horas"
              checked={
                formik.values.event_duration ===
                HOURS_EVENT.three_and_four_hours
              }
              onChange={() =>
                formik.setFieldValue(
                  'event_duration',
                  HOURS_EVENT.three_and_four_hours
                )
              }
            />
            <div className="flex gap-4 items-center">
              <Buttons.RadioButton
                label="Más de 4 horas"
                checked={formik.values.event_duration === HOURS_EVENT.custom}
                onChange={() =>
                  formik.setFieldValue('event_duration', HOURS_EVENT.custom)
                }
              />
              <Inputs.Text
                label="Horas"
                id="custom_duration"
                name="custom_duration"
                type="number"
                className="!w-[100px]"
                value={formik.values.custom_duration}
                onChange={formik.handleChange}
                error={formik.errors.custom_duration}
                min={5}
              />
            </div>
          </div>
        </div>

        <div className="w-full mt-5 border-b-[1px] border-[#dedede] mb-5 pb-5">
          <p className="font-bold mb-4">¿Cómo te enteraste de nosotros?</p>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 mt-2">
            {(referralSources as []).map((referal: SelectOption) => {
              const selected = formik.values.referral_source === referal.value;
              return (
                <button
                  key={referal.value}
                  type="button"
                  onClick={() => formik.setFieldValue('referral_source', referal.value)}
                  className={`flex items-center gap-3 border rounded-lg px-4 py-3 transition-all duration-200 shadow-sm focus:outline-none
                    ${selected ? 'border-main-500 bg-main-50 ring-2 ring-main-200' : 'border-gray-200 bg-white hover:border-main-300'}
                  `}
                >
                  {/* Puedes agregar un icono aquí si tienes uno por cada opción */}
                  <span className={`w-5 h-5 flex items-center justify-center rounded-full border ${selected ? 'bg-main-500 border-main-500' : 'border-gray-300 bg-white'}`}>
                    {selected && (
                      <svg width="16" height="16" fill="none" viewBox="0 0 16 16">
                        <path d="M4 8l3 3 5-5" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    )}
                  </span>
                  <span className={`text-base font-medium ${selected ? 'text-main-700' : 'text-gray-700'}`}>{referal.label}</span>
                </button>
              )
            })}
          </div>
        </div>

        <div className="w-full mt-5 mb-5 pb-5">
          <p className="font-bold mb-4">
            Tienes algún requerimiento o preferencia adicional que desees
            compartir?
          </p>
          <Inputs.TextArea
            label="Compártenos tus comentarios"
            rows={4}
            id="additional_comments"
            name="additional_comments"
            className="input-text-area w-full"
            value={formik.values.additional_comments}
            onValueChange={(value) =>
              formik.setFieldValue('additional_comments', value)
            }
            error={formik.errors.additional_comments}
          />
        </div>
      </div>
    </div>
  )
}

export default FormSiteEventClient
