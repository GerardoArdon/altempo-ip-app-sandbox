/**
 * Timezone data models
 */

import { SelectOption } from './inputProps.model'

export interface TimeZone {
  value: string // e.g., "America/New_York"
  label: string // e.g., "America/New York"
  offset: string // e.g., "-0400"
  display: string // e.g., "America/New York (UTC-0400)"
}

export interface TimeZoneResponse {
  count: number
  timezones: TimeZone[]
}

// TimeZoneOption is the same as SelectOption
export type TimeZoneOption = SelectOption

