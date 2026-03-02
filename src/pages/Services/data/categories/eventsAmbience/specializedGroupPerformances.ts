import { ServiceItem } from '../../../types/serviceTaxonomy.types'

// Import all specialized group sub-services
import {
  // Traditional Groups
  batucadaService,
  mariachiService,
  
  // Orchestras
  symphonyOrchestraService,
  chamberOrchestraService,
  bandaOrchestraService,
  marimbaEnsembleService,
  
  // Choirs
  smallChoirService,
  mediumChoirService,
  largeChoirService,
  
  // Chamber Ensembles
  stringQuartetService,
  structuredDuetService,
  
  // Rock Bands
  rockBandService
} from './specializedGroups'

/**
 * Specialized Group Performances Service Item
 */
export const specializedGroupPerformancesItem: ServiceItem = {
  id: 'presentaciones-vivo-ambientacion-produccion-corporativa-grupos-especializados',
  name: 'live_performances_ambience_specialized_groups',
  description: 'Live music services with specialized and professional musical groups',
  subServices: [
    // Traditional Groups
    batucadaService,
    mariachiService,
    
    // Orchestras
    symphonyOrchestraService,
    chamberOrchestraService,
    bandaOrchestraService,
    marimbaEnsembleService,
    
    // Choirs
    smallChoirService,
    mediumChoirService,
    largeChoirService,
    
    // Chamber Ensembles
    stringQuartetService,
    structuredDuetService,
    
    // Rock Bands
    rockBandService
  ]
}
