import { ServiceItem } from '../../../types/serviceTaxonomy.types'

// Import all dynamic group sub-services
import {
  duoService,
  trioService,
  quartetService,
  quintetService,
  sextetService,
  sevenMusiciansService,
  eightMusiciansService,
  nineMusiciansService,
  tenMusiciansService
} from './dynamicGroups'

/**
 * Dynamic Group Performances Service Item
 */
export const dynamicGroupPerformancesItem: ServiceItem = {
  id: 'presentaciones-vivo-ambientacion-produccion-corporativa-grupos-dinamicos',
  name: 'live_performances_ambience_dynamic_groups',
  description: 'Live music services with variable-sized musical groups',
  subServices: [
    duoService,
    trioService,
    quartetService,
    quintetService,
    sextetService,
    sevenMusiciansService,
    eightMusiciansService,
    nineMusiciansService,
    tenMusiciansService
  ]
}
