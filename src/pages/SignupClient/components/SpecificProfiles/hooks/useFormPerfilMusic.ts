import { useEffect, useState } from 'react'
import { SelectOption } from '@/types'
import useFetchList from '@/utils/apiUtils'

export interface PropsDataSpecificService {
  id: number
  name: string
  display_name: string
  description: string
  image: string
  extra_fields: ExtraFields
  item: number
}

export interface ExtraFields {
  extra_fields: ExtraField[]
}

export interface ExtraField {
  model: string
  api_url: string
  field_key: string
  field_type: string
  fiel_display_name: string
}

const useFormPerfilMusic = (item?: number) => {
  const [typeArtistOptions, setTypeArtistOptions] = useState<SelectOption[]>([])
  const [artistSelected, setArtistSelected] = useState<
    SelectOption | undefined
  >(undefined)
  const { data: dataSpecificServices } = useFetchList<PropsDataSpecificService>(
    {
      endpoint: `/specific-services/?item=${item}`
    }
  )

  useEffect(() => {
    if (dataSpecificServices.length > 0) {
      const options = dataSpecificServices.filter((artist) => artist.extra_fields).map((artist) => ({
        label: artist.display_name,
        value: artist.id.toString()
      }))
      const specialData = dataSpecificServices.filter((artist) => artist.extra_fields).map((artist) => ({
        name: artist.name,
        id: artist.id
      }))
      localStorage.setItem('services', JSON.stringify(specialData))
      setTypeArtistOptions(options)
    }
  }, [dataSpecificServices])

  return {
    dataSpecificServices,
    typeArtistOptions,
    artistSelected,
    setArtistSelected
  }
}

export default useFormPerfilMusic
