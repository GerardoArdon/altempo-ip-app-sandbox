import { SubService } from '../../../../types/serviceTaxonomy.types'

/**
 * Cuarteto - Four-member musical group
 */
export const quartetService: SubService = {
  id: 'cuarteto',
  name: 'quartet',
  description: 'Four-member musical group',
  attributes: [
    {
      id: 'member_names',
      name: 'member_names',
      type: 'text',
      required: true,
      placeholder: 'Enter the names of all four members separated by comma'
    },
    {
      id: 'member_1_role',
      name: 'first_member_role',
      type: 'text',
      required: true
    },
    {
      id: 'member_2_role',
      name: 'second_member_role',
      type: 'text',
      required: true
    },
    {
      id: 'member_3_role',
      name: 'third_member_role',
      type: 'text',
      required: true
    },
    {
      id: 'member_4_role',
      name: 'fourth_member_role',
      type: 'text',
      required: true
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
