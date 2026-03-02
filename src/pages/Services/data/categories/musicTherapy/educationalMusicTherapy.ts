import { ServiceItem } from '../../../types/serviceTaxonomy.types'

/**
 * Musicoterapia Educativa - Educational music therapy services
 */
export const educationalMusicTherapyItem: ServiceItem = {
  id: 'musicoterapia-educativa',
  name: 'educational_music_therapy',
  subServices: [
    {
      id: 'necesidades-especiales',
      name: 'special_needs_support',
      attributes: []
    },
    {
      id: 'desarrollo-cognitivo',
      name: 'cognitive_development',
      attributes: []
    },
    {
      id: 'habilidades-sociales',
      name: 'social_skills_development',
      attributes: []
    },
    {
      id: 'integracion-sensorial',
      name: 'sensory_integration',
      attributes: []
    }
  ]
}
