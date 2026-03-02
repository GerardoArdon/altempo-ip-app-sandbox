import { SubService } from '../../../../types/serviceTaxonomy.types'

/**
 * Choirs - Small, Medium, and Large Choirs
 */

export const smallChoirService: SubService = {
  id: 'coro-pequeño',
  name: 'small_choir',
  description: 'Small-format choir (8-16 voices)',
  attributes: [
    {
      id: 'choir_voices',
      name: 'number_of_voices',
      type: 'select',
      required: true,
      options: [
        { value: '8-voces', label: '8 voices' },
        { value: '12-voces', label: '12 voices' },
        { value: '16-voces', label: '16 voices' }
      ]
    },
    {
      id: 'vocal_arrangement',
      name: 'vocal_arrangement',
      type: 'select',
      required: true,
      options: [
        { value: 'satb', label: 'SATB (Soprano, Alto, Tenor, Bass)' },
        { value: 'voces-iguales', label: 'Equal Voices' },
        { value: 'mixto', label: 'Mixed Choir' }
      ]
    },
    {
      id: 'repertoire_style',
      name: 'repertoire_style',
      type: 'multiselect',
      options: [
        { value: 'clasico', label: 'Classical' },
        { value: 'contemporaneo', label: 'Contemporary' },
        { value: 'popular', label: 'Popular' },
        { value: 'religioso', label: 'Religious' },
        { value: 'folk', label: 'Folk' }
      ]
    },
    {
      id: 'event_type',
      name: 'event_type',
      type: 'multiselect',
      required: true,
      options: [
        { value: 'ceremonias-religiosas', label: 'Religious Ceremonies' },
        { value: 'conciertos-intimos', label: 'Intimate Concerts' },
        { value: 'bodas', label: 'Weddings' },
        { value: 'eventos-culturales', label: 'Cultural Events' }
      ]
    },
  ]
}

export const mediumChoirService: SubService = {
  id: 'coro-mediano',
  name: 'medium_choir',
  description: 'Medium-format choir (20-40 voices)',
  attributes: [
    {
      id: 'choir_voices',
      name: 'number_of_voices',
      type: 'select',
      required: true,
      options: [
        { value: '20-voces', label: '20 voices' },
        { value: '30-voces', label: '30 voices' },
        { value: '40-voces', label: '40 voices' }
      ]
    },
    {
      id: 'accompaniment_options',
      name: 'accompaniment_options',
      type: 'multiselect',
      options: [
        { value: 'piano', label: 'Piano' },
        { value: 'organo', label: 'Organ' },
        { value: 'orquesta-camara', label: 'Chamber Orchestra' },
        { value: 'a-capella', label: 'A Cappella' }
      ]
    },
    {
      id: 'repertoire_style',
      name: 'repertoire_style',
      type: 'multiselect',
      options: [
        { value: 'clasico', label: 'Classical' },
        { value: 'contemporaneo', label: 'Contemporary' },
        { value: 'popular', label: 'Popular' },
        { value: 'religioso', label: 'Religious' },
        { value: 'folk', label: 'Folk' }
      ]
    },
    {
      id: 'event_type',
      name: 'event_type',
      type: 'multiselect',
      required: true,
      options: [
        { value: 'conciertos', label: 'Concerts' },
        { value: 'ceremonias-oficiales', label: 'Official Ceremonies' },
        { value: 'eventos-religiosos', label: 'Religious Events' },
        { value: 'festivales', label: 'Festivals' }
      ]
    },
  ]
}

export const largeChoirService: SubService = {
  id: 'coro-grande',
  name: 'large_choir',
  description: 'Large-format choir (50+ voices)',
  attributes: [
    {
      id: 'choir_voices',
      name: 'number_of_voices',
      type: 'select',
      required: true,
      options: [
        { value: '50-voces', label: '50 voices' },
        { value: '80-voces', label: '80 voices' },
        { value: '100-voces', label: '100+ voices' }
      ]
    },
    {
      id: 'orchestral_accompaniment',
      name: 'orchestral_accompaniment',
      type: 'select',
      options: [
        { value: 'orquesta-sinfonica', label: 'Symphony Orchestra' },
        { value: 'orquesta-camara', label: 'Chamber Orchestra' },
        { value: 'piano-organo', label: 'Piano/Organ' },
        { value: 'a-capella', label: 'A Cappella' }
      ]
    },
    {
      id: 'repertoire_scale',
      name: 'repertoire_scale',
      type: 'multiselect',
      options: [
        { value: 'requiems', label: 'Requiems' },
        { value: 'oratorios', label: 'Oratorios' },
        { value: 'misas', label: 'Masses' },
        { value: 'cantatas', label: 'Cantatas' },
        { value: 'obras-contemporaneas', label: 'Contemporary Works' }
      ]
    },
    {
      id: 'event_type',
      name: 'event_type',
      type: 'multiselect',
      required: true,
      options: [
        { value: 'conciertos-magistrales', label: 'Masterful Concerts' },
        { value: 'ceremonias-estatales', label: 'State Ceremonies' },
        { value: 'festivales-internacionales', label: 'International Festivals' },
        { value: 'eventos-religiosos-mayores', label: 'Major Religious Events' }
      ]
    },
  ]
}
