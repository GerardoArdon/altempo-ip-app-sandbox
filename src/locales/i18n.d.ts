import 'i18next'
import commonES from './es/common.json'
import availabilityES from './es/availability.json'
import authES from './es/auth.json'
import businessES from './es/business.json'

// Define the resources type based on Spanish translations (our default)
const resources = {
  common: commonES,
  availability: availabilityES,
  auth: authES,
  business: businessES,
} as const

declare module 'i18next' {
  interface CustomTypeOptions {
    defaultNS: 'common'
    resources: typeof resources
  }
}
