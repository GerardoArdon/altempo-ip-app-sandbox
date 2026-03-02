import { SubService } from '../../../../types/serviceTaxonomy.types'

/**
 * Rock Bands - Rock and contemporary bands
 */

export const rockBandService: SubService = {
  id: 'banda-rock',
  name: 'rock_band',
  description: 'Rock band with classic formation',
  attributes: [
    {
      id: 'rock_subgenres',
      name: 'rock_subgenres',
      type: 'multiselect',
      options: [
        { value: 'rock-clasico', label: 'Classic Rock' },
        { value: 'hard-rock', label: 'Hard Rock' },
        { value: 'alternative-rock', label: 'Alternative Rock' },
        { value: 'indie-rock', label: 'Indie Rock' },
        { value: 'pop-rock', label: 'Pop Rock' }
      ]
    },
    {
      id: 'event_type',
      name: 'event_type',
      type: 'multiselect',
      required: true,
      options: [
        { value: 'conciertos', label: 'Concerts' },
        { value: 'festivales', label: 'Festivals' },
        { value: 'fiestas-privadas', label: 'Private Parties' },
        { value: 'eventos-corporativos', label: 'Corporate Events' }
      ]
    },
  ]
}
