import { Inputs } from '@/components'
import MusicoCard from './MusicoCard'
import { useEffect, useState } from 'react'
import { CategoryMusic } from '@/pages/TalentHunter/hooks/useStudent'
import { OrderItem } from '../SpecificProfiles'

interface PropsFormMusics {
  formik: any
  item: number
  categoriesMusic: CategoryMusic[]
  selectedCategoriesMusic: CategoryMusic[]
  setCategoriesMusic: (item: CategoryMusic[]) => void
  orderItem: OrderItem[]
  setOrderItem: (item: OrderItem[]) => void
}

const extrafield = {
  "vocalist": [
    {
      "field_key": "musician_voice_type",
      "fiel_display_name": "Tipo de voz requerida",
      "field_type": "select",
      "model": "core.MusicianVoiceType",
      "api_url": "musician-voices-types/"
    },
    {
      "field_key": "quantity",
      "fiel_display_name": "Cantidad",
      "field_type": "number",
      "model": "",
      "api_url": ""
    }
  ],
  "instrumentalist": [
    {
      "field_key": "musician_voice_type",
      "fiel_display_name": "Genero",
      "field_type": "select",
      "model": "core.MusicianVoiceType",
      "api_url": "musician-voices-types/"
    },
    {
      "field_key": "instruments",
      "fiel_display_name": "Tipo de instrumento requerido",
      "field_type": "select",
      "model": "core.Instrument",
      "api_url": "instruments/"
    },
    {
      "field_key": "quantity",
      "fiel_display_name": "Cantidad",
      "field_type": "number",
      "model": "",
      "api_url": ""
    }
  ],
  "multiinstrumentalist": [
    {
      "field_key": "instruments",
      "fiel_display_name": "Tipo de instrumento requerido",
      "field_type": "multiple_select",
      "model": "core.Instrument",
      "api_url": "instruments/"
    },
    {
      "field_key": "musician_voice_type",
      "fiel_display_name": "Genero",
      "field_type": "select",
      "model": "core.MusicianVoiceType",
      "api_url": "musician-voices-types/"
    },
    {
      "field_key": "quantity",
      "fiel_display_name": "Cantidad",
      "field_type": "number",
      "model": "",
      "api_url": ""
    }
  ],
  "djproductor": [
    {
      "field_key": "dj_type",
      "fiel_display_name": "Tipo de DJ",
      "field_type": "select",
      "model": "core.DJType",
      "api_url": "dj-types/"
    },
    {
      "field_key": "musician_voice_type",
      "fiel_display_name": "Genero",
      "field_type": "select",
      "model": "core.MusicianVoiceType",
      "api_url": "musician-voices-types/"
    },
    {
      "field_key": "quantity",
      "fiel_display_name": "Cantidad",
      "field_type": "number",
      "model": "",
      "api_url": ""
    }
  ]
}

interface ArtistData {
  [key: string]: {
    [key: string]: string | string[]
  }
}

const FormPerfilesMusicosClient = ({
  item, categoriesMusic, selectedCategoriesMusic, setCategoriesMusic,
  orderItem, setOrderItem
}: PropsFormMusics) => {
  const LOCAL_STORAGE_KEY = 'formDataServicios'
  const [formDataGeneral, setFormDataGeneral] = useState<ArtistData>({})

  const handleMusicoCardChange = (_name: string, data: any, category: number) => {
    const newData = orderItem.map(item => item)
    const order = newData.find(item => item.category_music === category)
    if (order) {
      newData.forEach(item => {
        if (item.category_music === category) {
          item.dj_type = data.dj_type?.value
          item.musician_voice_type = data.musician_voice_type?.value
          item.vocal_style = data.vocal_style?.value
          item.instruments = data.instruments?.map((item: { value: string }) => item.value)
        }
      })
    } else {
      newData.push({
        ...{
          dj_type: data.dj_type?.value,
          musician_voice_type: data.musician_voice_type?.value,
          vocal_style: data.vocal_style?.value,
          instruments: data.instruments?.map((item: { value: string }) => item.value)
        }, ...{ category_music: category }
      })
    }
    setOrderItem(newData)
  }

  const handleMusicoCardChangeLocal = (name: string, data: any) => {
    setFormDataGeneral((prevData) => ({
      ...prevData,
      [name]: data
    }))
  }

  useEffect(() => {
    const storedFormData = localStorage.getItem(LOCAL_STORAGE_KEY)
    if (storedFormData !== '{}' && storedFormData) {
      setFormDataGeneral(JSON.parse(storedFormData))
    }
  }, [])

  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(formDataGeneral))
  }, [formDataGeneral])
  return (
    <div className="w-full mt-5">
      <p className="font-bold">¿Qué tipo de presentación buscas?</p>
      <p className="text-[#888FA8] mb-5">
        Busca el tipo de solista que buscas contratar
      </p>
      <Inputs.Select
        label="Selecciona el tipo de artista"
        id="category_music"
        name="category_music"
        options={categoriesMusic.map(item => ({
          label: item.name,
          value: item.id.toString()
        }))}
        onSelectChange={(option) => {
          const data = categoriesMusic.find(item => item.id.toString() === option.value)
          if (data && selectedCategoriesMusic.length < item) {
            const newData = selectedCategoriesMusic.map(category => category)
            newData.push(data)
            setCategoriesMusic(newData)
          }
        }}
      />
      <div className="mt-5 md:flex items-center">
        <div className="w-full md:w-9/12">
          <p className="font-bold">¿Quieres agregar un nuevo músico?</p>
          <p className="text-[#888FA8] mb-5">
            Completa los performers que buscas para tu evento y obtener una
            experiencia única
          </p>
        </div>
      </div>
      <div className="w-full">
        <div className="flex flex-col">
          {selectedCategoriesMusic.map(
            (data) => {
              return (
                <MusicoCard
                  key={data.id}
                  data={extrafield[data.type_musician] || undefined}
                  displayName={data.name}
                  image={data.image}
                  initialFormData={formDataGeneral[data.name] || {}}
                  onFormDataChange={(dataField) => {
                    handleMusicoCardChange(data.name, dataField, data.id)
                    handleMusicoCardChangeLocal(data.name, dataField)
                  }}
                />
              )
            }
          )}
        </div>
      </div>
    </div>
  )
}

export default FormPerfilesMusicosClient
