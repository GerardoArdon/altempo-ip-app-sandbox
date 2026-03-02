import { ServiceCategory } from '../../../types/serviceTaxonomy.types'

// Import service items
import { clinicalMusicTherapyItem } from './clinicalMusicTherapy'
import { educationalMusicTherapyItem } from './educationalMusicTherapy'

/**
 * Musicoterapia Category - Therapeutic and wellness music services
 */
export const musicTherapyCategory: ServiceCategory = {
  id: 'musicoterapia',
  name: 'music_therapy',
  description: 'Therapeutic and wellness music services',
  icon: '🧘',
  color: '#F59E0B',
  serviceItems: [
    clinicalMusicTherapyItem,
    educationalMusicTherapyItem
  ]
}
