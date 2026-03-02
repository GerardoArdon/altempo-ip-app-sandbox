import { useEffect, useState } from 'react'
import { Inputs, Loader, OptimizedImage } from '@/components'
import { ExtraField } from '../hooks/useFormPerfilMusic'
import { api } from '@/services/apiService'
import { MultiSelect } from '@/components/Inputs'

interface PropsMusicoCard {
  data?: ExtraField[]
  displayName: string
  image: string
  initialFormData: Record<string, any>
  onFormDataChange: (data: Record<string, any>) => void
}
export interface PropsFielApiResponse {
  data: any
  status: number
}

export interface Data {
  count: number
  next: any
  previous: any
  results: Result[]
}

export interface Result {
  id: number
  name: string
  description: string
}
interface Opcion {
  label: string
  value: string
}

interface OpcionesSelect {
  [key: string]: Opcion[]
}

const MusicoCard = ({
  data,
  displayName,
  image,
  initialFormData,
  onFormDataChange
}: PropsMusicoCard) => {
  const [loading, setLoading] = useState(true)
  const [formData, setFormData] = useState(initialFormData)
  const [opcionesSelect, setOpcionesSelect] = useState<OpcionesSelect>({})

  const handleChange = (
    event: any,
    nameKey: string,
    isMultiple?: boolean
  ): void => {
    let newValue: any
    const inputMultiple = isMultiple ?? false

    if (nameKey) {
      if (Array.isArray(event) && inputMultiple) {
        newValue = event
      } else if (
        event &&
        typeof event === 'object' &&
        event.value !== undefined
      ) {
        newValue = event
      } else {
        newValue = event
      }

      const newFormData = {
        ...formData,
        [nameKey]: newValue
      }

      setFormData(newFormData)
      onFormDataChange(newFormData)
    }
  }

  useEffect(() => {
    if (!data) {
      setLoading(false)
      return
    }

    const cargarOpciones = async (data: ExtraField) => {
      if (
        data.field_type === 'select' ||
        data.field_type === 'multiple_select'
      ) {
        if (data.api_url) {
          try {
            const response: PropsFielApiResponse = await api.get<Data | Result[]>(
              `/${data.api_url}`
            )
            let dataResponse: Opcion[] = []
            if (data.field_key === 'instruments') {
              dataResponse = response.data?.map((item: any) => ({
                label: item.name,
                value: item.id.toString()
              }))
            } else if (response.data as Data) {
              dataResponse = response.data.results?.map((item: any) => ({
                label: item.name,
                value: item.id.toString()
              }))
            }
            setOpcionesSelect((prevOpciones) => ({
              ...prevOpciones,
              [data.field_key]: dataResponse
            }))
          } catch (error) {
            console.error('Error al cargar opciones:', error)
          }
        }
      }
    }

    if (data) {
      data.forEach(cargarOpciones)
      setTimeout(() => {
        setLoading(false)
      }, 1000)
    }
  }, [data])

  useEffect(() => {
    setFormData(initialFormData)
  }, [initialFormData])

  return (
    <div className="w-full border-gray-200 border-b-[1px]">
      {loading ? (
        <div className="w-full h-[120px] flex justify-center items-center">
          <Loader loading={true} />
        </div>
      ) : (
        <div className="md:w-[75%] lg:w-[70%]">
          <div className="md:flex items-center">
            <div className="w-full md:w-1/4 mt-5 md:mt-0">
              <OptimizedImage
                alt="sign-up"
                className="rounded-lg"
                src={image}
                loading="lazy"
                blur
              />
            </div>
            <div className="md:w-3/4 flex flex-col gap-2 md:p-5 ">
              <p className="text-xl font-medium mt-3">{displayName}</p>

              {data?.map((extraField: ExtraField) => (
                <div
                  key={extraField.field_key}
                  style={{ marginBottom: '10px' }}
                >
                  <label htmlFor={extraField.field_key}>
                    {extraField.fiel_display_name}
                  </label>

                  {extraField.field_type === 'select' && (
                    <Inputs.Select
                      label="Selecciona el tipo de artista"
                      id={extraField.field_key}
                      name={extraField.field_key}
                      options={
                        opcionesSelect[extraField.field_key]?.map(
                          (opcion: Opcion) => ({
                            label: opcion.label,
                            value: opcion.value
                          })
                        ) ?? []
                      }
                      onSelectChange={(e) =>
                        handleChange(e, extraField.field_key)
                      }
                      value={formData[extraField.field_key]}
                      selectedValue={formData[extraField.field_key]}
                    />
                  )}
                  {extraField.field_type === 'multiple_select' && (
                    <MultiSelect
                      label="Seleccióna los instrumentos que necesitas"
                      id={extraField.field_key}
                      name={extraField.field_key}
                      options={(opcionesSelect[extraField.field_key] ?? []).map(
                        (opcion) => ({
                          label: opcion.label,
                          value: opcion.value
                        })
                      )}
                      value={formData[extraField.field_key]}
                      selectedValues={formData[extraField.field_key] ?? []}
                      onSelectChange={(e) => {
                        handleChange(e, extraField.field_key, true)
                      }}
                    />
                  )}
                  {extraField.field_type === 'number' && (
                    <Inputs.Text
                      label="Cantidad"
                      id={extraField.field_key}
                      name={extraField.field_key}
                      type="number"
                      className="!w-[140px]"
                      value={formData[extraField.field_key] || ''}
                      onChange={(e) =>
                        handleChange(
                          (e.target as HTMLInputElement).value,
                          extraField.field_key
                        )
                      }
                      min={0}
                    />
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default MusicoCard
