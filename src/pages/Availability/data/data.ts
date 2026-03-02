import { SelectOption } from '@/types'
import { ServiceAvailability } from '../components/MonthlyAvailability'
import { Schedule } from '../store/service.store'

export const defaultServices: ServiceAvailability[] = [
  {
    id: '1',
    name: 'Eventos externos',
    color: '#8B5CF6',
    available: true,
    type: 'Ambos'
  },
  {
    id: '2',
    name: 'Conciertos',
    color: '#06B6D4',
    available: true,
    type: 'Presenciales'
  },
  {
    id: '3',
    name: 'Clases',
    color: '#F59E0B',
    available: false,
    type: 'Virtuales'
  },
  {
    id: '4',
    name: 'Conferencias',
    color: '#EF4444',
    available: true,
    type: 'Ambos'
  },
  {
    id: '5',
    name: 'Prácticas personales',
    color: '#7C3AED',
    available: true,
    type: 'Virtuales'
  }
]


export const timezones: SelectOption[] = [
  { label: '(UTC-05:00) Bogotá, Lima, Quito', value: 'America/Bogota' },
  { label: '(UTC-06:00) Ciudad de México', value: 'America/Mexico_City' },
  {
    label: '(UTC-03:00) Buenos Aires',
    value: 'America/Argentina/Buenos_Aires'
  },
  {
    label: '(UTC+01:00) Bruselas, Copenhague, Madrid, París',
    value: 'Europe/Madrid'
  },
  { label: '(UTC+00:00) Londres, Lisboa', value: 'Europe/London' }
]

export const weekdays = [
  'Monday',
  'Tuesday', 
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
  'Sunday'
] as const

export const initialSchedule: Schedule = {
  Monday: {
    active: false,
    ranges: []
  },
  Tuesday: {
    active: false,
    ranges: []
  },
  Wednesday: {
    active: false,
    ranges: []
  },
  Thursday: {
    active: false,
    ranges: []
  },
  Friday: {
    active: false,
    ranges: []
  },
  Saturday: {
    active: false,
    ranges: []
  },
  Sunday: {
    active: false,
    ranges: []
  }
}