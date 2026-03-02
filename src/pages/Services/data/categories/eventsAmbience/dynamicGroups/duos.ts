import { SubService } from '../../../../types/serviceTaxonomy.types'

/**
 * Dueto - Two-member musical group
 */
export const duoService: SubService = {
  id: 'dueto',
  name: 'duo',
  description: 'Two-member musical group',
  attributes: [
    {
      id: 'member_names',
      name: 'member_names',
      type: 'text',
      required: true,
      placeholder: 'Enter the names of both members separated by comma'
    },
    {
      id: 'member_1_role',
      name: 'first_member_role',
      type: 'text',
      required: true,
      placeholder: 'E.g: Lead vocalist, Guitarist'
    },
    {
      id: 'member_2_role',
      name: 'second_member_role',
      type: 'text',
      required: true,
      placeholder: 'E.g: Backing vocalist, Pianist'
    },
    {
      id: 'event_type',
      name: 'event_type',
      type: 'multiselect',
      required: true,
      options: [
        { value: 'bodas', label: 'Weddings' },
        { value: 'eventos-corporativos', label: 'Corporate Events' },
        { value: 'recepciones', label: 'Receptions' },
        { value: 'cenas-gala', label: 'Gala Dinners' },
        { value: 'cocktail-parties', label: 'Cocktail Parties' },
        { value: 'inauguraciones', label: 'Grand Openings' },
        { value: 'celebraciones-privadas', label: 'Private Celebrations' }
      ]
    },
  ]
}
