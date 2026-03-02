/**
 * Service Taxonomy Types - 4-Level Hierarchy
 * Level 1: ServiceCategory (Category) - High-level type (Aprendizaje, Event & Ambiance, etc.)
 * Level 2: ServiceItem (Item) - Main service type within category
 * Level 3: SubService (Specific Service) - Specific service implementation
 * Level 4: AttributeSpec (Attribute/Composition) - Specific properties/instruments/details
 */

export type AttributeType = 
  | 'text' 
  | 'number' 
  | 'select' 
  | 'multiselect' 
  | 'boolean' 
  | 'time' 
  | 'duration' 
  | 'price'
  | 'textarea'
  | 'email'
  | 'phone'
  | 'url'

export interface AttributeOption {
  value: string
  label: string
  description?: string
}

export interface AttributeSpec {
  id: string                    // stable identifier (slug)
  name: string                  // human-readable label
  type: AttributeType
  required?: boolean
  placeholder?: string
  options?: AttributeOption[]   // for select/multiselect types
  help?: string                 // help text/tooltip
  min?: number                  // for number/duration types
  max?: number                  // for number/duration types
  defaultValue?: any            // default value for this attribute
  validation?: {
    pattern?: string            // regex pattern for text validation
    minLength?: number
    maxLength?: number
  }
}

export interface SubService {
  id: string
  name: string
  description?: string
  icon?: string
  attributes: AttributeSpec[]   // Level 4: specific attributes for this sub-service
  isPopular?: boolean          // highlight in UI
}

export interface ServiceItem {
  id: string
  name: string
  description?: string
  icon?: string
  subServices: SubService[]    // Level 3: specific services in this item
  isPopular?: boolean          // highlight in UI
}

export interface ServiceCategory {
  id: string
  name: string
  description?: string
  icon?: string
  color?: string               // theme color for UI
  serviceItems: ServiceItem[]  // Level 2: main service types in this category
}

export type AttrValue = string | number | boolean | string[] | null

// Pricing interval for services
export interface PricingInterval {
  id: string
  duration: number
  unit: 'hours' | 'minutes'
  price: number
  isBase?: boolean
}

// User's service instance with attribute values
export interface ServiceFormData {
  id: string                    // local card id
  ownerId?: number             // user/project owner reference

  // Taxonomy references
  categoryId: string           // references ServiceCategory.id
  serviceItemId: string        // references ServiceItem.id
  subServiceId: string         // references SubService.id
  
  // Basic service info
  title: string
  description?: string
  price?: number               // @deprecated - kept for backward compatibility
  currency?: string
  pricingIntervals?: PricingInterval[]  // new pricing model
  
  // Instrument selection
  selectedInstruments?: string[]        // individual instruments selected
  selectedInstrumentSet?: number        // instrument set ID selected
  
  // Dynamic attributes based on selected sub-service
  attributes: Record<string, AttrValue>
  
  // Common fields
  availability?: AvailabilityData
  isActive?: boolean
  isCompleted?: boolean
  
  // Metadata
  createdAt?: string
  updatedAt?: string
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

// Template for creating new services
export interface ServiceTemplate {
  id: string
  name: string
  description: string
  categoryId: string
  serviceItemId: string
  subServiceId: string
  defaultData: Partial<ServiceFormData>
  isPopular?: boolean
}

// Validation result for service forms
export interface ServiceValidation {
  isValid: boolean
  errors: Record<string, string>
  warnings: Record<string, string>
}

// Context type for service form management
export interface ServiceFormContextType {
  services: ServiceFormData[]
  taxonomy: ServiceCategory[]
  addService: (template?: ServiceTemplate) => void
  removeService: (id: string) => void
  updateService: (id: string, data: Partial<ServiceFormData>) => void
  validateService: (id: string) => ServiceValidation
  applyDefaults: (defaults: Partial<ServiceFormData>) => void
  previewMode: boolean
  setPreviewMode: (enabled: boolean) => void
  
  // Taxonomy helpers
  getCategory: (categoryId: string) => ServiceCategory | undefined
  getServiceItem: (categoryId: string, serviceItemId: string) => ServiceItem | undefined
  getSubService: (categoryId: string, serviceItemId: string, subServiceId: string) => SubService | undefined
  getAttributeSpecs: (categoryId: string, serviceItemId: string, subServiceId: string) => AttributeSpec[]
}
