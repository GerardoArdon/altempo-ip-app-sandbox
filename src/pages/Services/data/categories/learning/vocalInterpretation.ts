import { ServiceItem } from '../../../types/serviceTaxonomy.types'

/**
 * Specialized Vocal Interpretation
 */
export const vocalInterpretationItem: ServiceItem = {
  id: 'interpretacion-vocal-especializada',
  name: 'specialized_vocal_interpretation',
  description: 'Advanced vocal interpretation techniques',
  subServices: [
    {
      id: 'opera-lirica',
      name: 'opera_art_song',
      description: 'Operatic and art song interpretation techniques',
      attributes: [
        {
          id: 'operatic_techniques',
          name: 'operatic_techniques',
          type: 'multiselect',
          options: [
            { value: 'bel-canto', label: 'Bel Canto' },
            { value: 'recitativo', label: 'Recitative' },
            { value: 'aria', label: 'Aria' },
            { value: 'coloratura', label: 'Coloratura' }
          ]
        }
      ]
    },
    {
      id: 'musical-teatro',
      name: 'musical_theatre',
      description: 'Singing for musical theatre and stage works',
      attributes: [
        {
          id: 'theatre_skills',
          name: 'theatre_skills',
          type: 'multiselect',
          options: [
            { value: 'actuacion-cantada', label: 'Sung Acting' },
            { value: 'expresion-corporal', label: 'Body Expression' },
            { value: 'caracterizacion', label: 'Characterization' },
            { value: 'improvisacion', label: 'Improvisation' }
          ]
        }
      ]
    },
    {
      id: 'canto-popular-contemporaneo',
      name: 'contemporary_popular_singing',
      description: 'Popular and contemporary vocal styles',
      attributes: [
        {
          id: 'contemporary_styles',
          name: 'contemporary_styles',
          type: 'multiselect',
          options: [
            { value: 'pop', label: 'Pop' },
            { value: 'rock', label: 'Rock' },
            { value: 'jazz-vocal', label: 'Jazz Vocal' },
            { value: 'r-and-b', label: 'R&B' },
            { value: 'soul', label: 'Soul' },
            { value: 'indie', label: 'Indie' }
          ]
        }
      ]
    }
  ]
}
