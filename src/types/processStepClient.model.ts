import { ProcessOption } from './processStep.model'

export interface processStepClient {
  id: any
  step: string
  title: string
  description: string
  options: ProcessOption[]
}
