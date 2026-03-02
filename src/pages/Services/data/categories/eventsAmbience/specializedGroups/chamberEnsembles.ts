import { SubService } from '../../../../types/serviceTaxonomy.types'

/**
 * Chamber Ensembles - String Quartets and Structured Duets
 */

export const stringQuartetService: SubService = {
  id: 'cuarteto-cuerdas',
  name: 'string_quartet',
  description: 'Classical string quartet',
  attributes: [
    {
      id: 'string_configuration',
      name: 'configuration',
      type: 'select',
      required: true,
      options: [
        { value: 'tradicional', label: 'Traditional (2 violins, viola, cello)' },
        { value: 'alternativa', label: 'Alternative Configuration' }
      ]
    },
    {
      id: 'repertoire_focus',
      name: 'repertoire_focus',
      type: 'multiselect',
      options: [
        { value: 'clasico', label: 'Classical (Mozart, Beethoven)' },
        { value: 'romantico', label: 'Romantic (Brahms, Dvořák)' },
        { value: 'contemporaneo', label: 'Contemporary' },
        { value: 'popular-adaptado', label: 'Adapted Popular' }
      ]
    },
    {
      id: 'event_type',
      name: 'event_type',
      type: 'multiselect',
      required: true,
      options: [
        { value: 'bodas-elegantes', label: 'Elegant Weddings' },
        { value: 'ceremonias-intimas', label: 'Intimate Ceremonies' },
        { value: 'cenas-gala', label: 'Gala Dinners' },
        { value: 'eventos-corporativos-exclusivos', label: 'Exclusive Corporate Events' }
      ]
    },
    
  ]
}

export const structuredDuetService: SubService = {
  id: 'duetos-estructurados',
  name: 'structured_duet',
  description: 'Musical duets with established repertoire and format',
  attributes: [
    {
      id: 'duet_type',
      name: 'duet_type',
      type: 'select',
      required: true,
      options: [
        { value: 'vocal-vocal', label: 'Vocal-Vocal' },
        { value: 'vocal-instrumental', label: 'Vocal-Instrumental' },
        { value: 'instrumental-instrumental', label: 'Instrumental-Instrumental' }
      ]
    },
    {
      id: 'musical_style',
      name: 'musical_style',
      type: 'multiselect',
      options: [
        { value: 'clasico', label: 'Classical' },
        { value: 'jazz', label: 'Jazz' },
        { value: 'pop', label: 'Pop' },
        { value: 'folk', label: 'Folk' },
        { value: 'bossa-nova', label: 'Bossa Nova' },
        { value: 'boleros', label: 'Boleros' }
      ]
    },
    {
      id: 'repertoire_language',
      name: 'repertoire_language',
      type: 'multiselect',
      options: [
        { value: 'español', label: 'Spanish' },
        { value: 'ingles', label: 'English' },
        { value: 'italiano', label: 'Italian' },
        { value: 'frances', label: 'French' },
        { value: 'instrumental', label: 'Instrumental' }
      ]
    },
    {
      id: 'event_type',
      name: 'event_type',
      type: 'multiselect',
      required: true,
      options: [
        { value: 'bodas-romanticas', label: 'Romantic Weddings' },
        { value: 'cenas-intimas', label: 'Intimate Dinners' },
        { value: 'eventos-corporativos-elegantes', label: 'Elegant Corporate Events' },
        { value: 'serenatas', label: 'Serenades' }
      ]
    },
  ]
}
