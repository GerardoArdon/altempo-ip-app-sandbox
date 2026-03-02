import { SelectOption } from '@/types'

export type GenericObject = {
  id: string
  name: string
  iso_code?: string
}

export const toLabelValue = (data: GenericObject[]): SelectOption[] => {
  return data.map((item) => ({
    label: item.name.toString(),
    value: item.id
  }))
}
