import { ServiceCategory } from '../../../types/serviceTaxonomy.types'

// Import all service items
import { instrumentsAndSingingItem } from './instrumentsAndSinging'
import { electronicMusicItem } from './electronicMusic'
import { musicalProductionItem } from './musicalProduction'
import { compositionArrangementsItem } from './compositionArrangements'
import { musicTheoryItem } from './musicTheory'
import { ensemblesItem } from './ensembles'
import { vocalInterpretationItem } from './vocalInterpretation'
import { innovativeTeachingItem } from './innovativeTeaching'
import { masterclassesItem } from './masterclasses'

/**
 * Aprendizaje Category - Educational services for musical development
 */
export const learningCategory: ServiceCategory = {
  id: 'aprendizaje',
  name: 'learning',
  description: 'Educational services for musical development',
  icon: '🎓',
  color: '#8B5CF6',
  serviceItems: [
    instrumentsAndSingingItem,
    electronicMusicItem,
    musicalProductionItem,
    compositionArrangementsItem,
    musicTheoryItem,
    ensemblesItem,
    vocalInterpretationItem,
    innovativeTeachingItem,
    masterclassesItem
  ]
}
