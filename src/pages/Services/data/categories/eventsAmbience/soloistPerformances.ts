import { ServiceItem } from '../../../types/serviceTaxonomy.types'

// Import all soloist sub-services
import { 
  instrumentalSoloistService,
  vocalInstrumentalSoloistService,
  vocalSoloistService,
  djService
} from './soloists/index'

/**
 * Soloist Performances Service Item
 */
export const soloistPerformancesItem: ServiceItem = {
  id: 'presentaciones-vivo-ambientacion-produccion-corporativa-solistas',
  name: 'live_performances_ambience_soloists',
  description: 'Live music services with soloists for events and ambience',
  subServices: [
    instrumentalSoloistService,
    vocalInstrumentalSoloistService,
    vocalSoloistService,
    djService
  ]
}
