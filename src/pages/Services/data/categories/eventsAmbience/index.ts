import { ServiceCategory } from '../../../types/serviceTaxonomy.types'

// Import service items
import { soloistPerformancesItem } from './soloistPerformances'
import { dynamicGroupPerformancesItem } from './dynamicGroupPerformances'
import { specializedGroupPerformancesItem } from './specializedGroupPerformances'

/**
 * Eventos y Ambientación Musical Category - Live music and event services
 */
export const eventsAmbienceCategory: ServiceCategory = {
  id: 'eventos-ambientacion',
  name: 'events_ambience',
  description: 'Live music and event ambience services',
  icon: '🎤',
  color: '#EF4444',
  serviceItems: [
    soloistPerformancesItem,
    dynamicGroupPerformancesItem,
    specializedGroupPerformancesItem
  ]
}
