export interface ServiceFormData {
  id: string
  type: ServiceType
  subType?: string
  title: string
  description: string
  price: number
  currency: string
  availability: AvailabilityData
  isCompleted: boolean
  
  // Service-specific fields
  teaching?: TeachingFields
  recording?: RecordingFields
  performance?: PerformanceFields
}

export interface TeachingFields {
  instrument: string
  skillLevel: SkillLevel[]
  mode: TeachingMode[]
  sessionDuration: number
  groupSize: number
  materialsIncluded: boolean
  curriculum?: string
}

export interface RecordingFields {
  studioLocation: string
  equipment: string[]
  hourlyRate: number
  trackingServices: boolean
  mixingServices: boolean
  masteringServices: boolean
  genres: string[]
}

export interface PerformanceFields {
  genres: string[]
  duration: number
  stageRequirements: string
  soundSystemRequired: boolean
  lightingRequired: boolean
  bandSize: number
  travelDistance: number
}

export interface AvailabilityData {
  schedule: ScheduleSlot[]
  timezone: string
  bookingAdvance: number
  cancellationPolicy: string
}

export interface ScheduleSlot {
  day: string
  startTime: string
  endTime: string
  available: boolean
}

export type ServiceType = 'teaching' | 'recording' | 'performance' | 'composition' | 'mixing'

export type SkillLevel = 'beginner' | 'intermediate' | 'advanced' | 'professional'

export type TeachingMode = 'online' | 'in-person' | 'hybrid'

export interface ServiceTemplate {
  id: string
  name: string
  description: string
  type: ServiceType
  defaultData: Partial<ServiceFormData>
}

export interface ServiceValidation {
  isValid: boolean
  errors: Record<string, string>
  warnings: Record<string, string>
}

export interface ServiceFormContextType {
  services: ServiceFormData[]
  addService: (template?: ServiceTemplate) => void
  removeService: (id: string) => void
  updateService: (id: string, data: Partial<ServiceFormData>) => void
  validateService: (id: string) => ServiceValidation
  applyDefaults: (defaults: Partial<ServiceFormData>) => void
  previewMode: boolean
  setPreviewMode: (enabled: boolean) => void
}
