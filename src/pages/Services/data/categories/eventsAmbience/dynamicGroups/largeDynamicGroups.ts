import { SubService } from '../../../../types/serviceTaxonomy.types'

/**
 * Large Dynamic Groups - Groups with 6 to 10 musicians
 */

export const sextetService: SubService = {
  id: 'sexteto',
  name: 'sextet',
  description: 'Six-member musical group',
  attributes: [
    {
      id: 'member_names',
      name: 'member_names',
      type: 'text',
      required: true,
      placeholder: 'Enter the names of all six members separated by comma'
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
      id: 'member_6_role',
      name: 'sixth_member_role',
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

export const sevenMusiciansService: SubService = {
  id: 'siete-musicos',
  name: 'seven_musicians',
  description: 'Seven-member musical group',
  attributes: [
    {
      id: 'member_names',
      name: 'member_names',
      type: 'text',
      required: true,
      placeholder: 'Enter the names of all seven members separated by comma'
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
      id: 'member_6_role',
      name: 'sixth_member_role',
      type: 'text',
      required: true
    },
    {
      id: 'member_7_role',
      name: 'seventh_member_role',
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

export const eightMusiciansService: SubService = {
  id: 'ocho-musicos',
  name: 'eight_musicians',
  description: 'Eight-member musical group',
  attributes: [
    {
      id: 'member_names',
      name: 'member_names',
      type: 'text',
      required: true,
      placeholder: 'Enter the names of all eight members separated by comma'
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
      id: 'member_6_role',
      name: 'sixth_member_role',
      type: 'text',
      required: true
    },
    {
      id: 'member_7_role',
      name: 'seventh_member_role',
      type: 'text',
      required: true
    },
    {
      id: 'member_8_role',
      name: 'eighth_member_role',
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

export const nineMusiciansService: SubService = {
  id: 'nueve-musicos',
  name: 'nine_musicians',
  description: 'Nine-member musical group',
  attributes: [
    {
      id: 'member_names',
      name: 'member_names',
      type: 'text',
      required: true,
      placeholder: 'Enter the names of all nine members separated by comma'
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
      id: 'member_6_role',
      name: 'sixth_member_role',
      type: 'text',
      required: true
    },
    {
      id: 'member_7_role',
      name: 'seventh_member_role',
      type: 'text',
      required: true
    },
    {
      id: 'member_8_role',
      name: 'eighth_member_role',
      type: 'text',
      required: true
    },
    {
      id: 'member_9_role',
      name: 'ninth_member_role',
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

export const tenMusiciansService: SubService = {
  id: 'diez-musicos',
  name: 'ten_musicians',
  description: 'Ten-member musical group',
  attributes: [
    {
      id: 'member_names',
      name: 'member_names',
      type: 'text',
      required: true,
      placeholder: 'Enter the names of all ten members separated by comma'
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
      id: 'member_6_role',
      name: 'sixth_member_role',
      type: 'text',
      required: true
    },
    {
      id: 'member_7_role',
      name: 'seventh_member_role',
      type: 'text',
      required: true
    },
    {
      id: 'member_8_role',
      name: 'eighth_member_role',
      type: 'text',
      required: true
    },
    {
      id: 'member_9_role',
      name: 'ninth_member_role',
      type: 'text',
      required: true
    },
    {
      id: 'member_10_role',
      name: 'tenth_member_role',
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
