// Import all specialized group sub-services
import { batucadaService, mariachiService } from './traditionalGroups'
import { 
  symphonyOrchestraService, 
  chamberOrchestraService, 
  bandaOrchestraService, 
  marimbaEnsembleService 
} from './orchestras'
import { smallChoirService, mediumChoirService, largeChoirService } from './choirs'
import { stringQuartetService, structuredDuetService } from './chamberEnsembles'
import { rockBandService } from './rockBands'

export {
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
}
