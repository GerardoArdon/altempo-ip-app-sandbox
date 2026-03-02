import { SubService } from '../../../../types/serviceTaxonomy.types'

/**
 * Quinteto - Five-member musical group
 */
export const quintetService: SubService = {
  id: 'quinteto',
  name: 'quintet',
  description: 'Five-member musical group',
  attributes: [
    {
      id: 'member_names',
      name: 'member_names',
      type: 'text',
      required: true,
      placeholder: 'Enter the names of all five members separated by comma'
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
      id: 'member_5_role',
      name: 'fifth_member_role',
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
