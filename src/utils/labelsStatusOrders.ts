import {
  ORDER_STATUS_VISIBILITY,
  ORDER_STATUS_ACTION_TITLES,
  ORDER_STATUS_DESCRIPTIONS
} from '@/enums/orderStatus.enum'

export const handleShowStatusOrder = (status: string): boolean => {
  return ORDER_STATUS_VISIBILITY[status] === true
}

export const handleTitleStatusOrder = (status: string): string => {
  return ORDER_STATUS_ACTION_TITLES[status] ?? ''
}

export const handleDescriptionStatusOrder = (status: string): string => {
  return ORDER_STATUS_DESCRIPTIONS[status] ?? ''
}
