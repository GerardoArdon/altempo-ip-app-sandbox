export interface ProcessStep {
  id: any
  title: string
  options: ProcessOption[]
  description?: string
  completed?: boolean
  isActive?: boolean
  isRequired?: boolean
  isMultiple?: boolean
  image?: string
}

export interface ProcessOption {
  id: string | number
  title: string
  description?: string
  image?: string
  isSelected?: boolean
}
