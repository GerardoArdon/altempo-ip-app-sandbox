import { SubService } from '../../../../types/serviceTaxonomy.types'

/**
 * Orchestras - Symphony and Chamber Orchestras
 */

export const symphonyOrchestraService: SubService = {
  id: 'orquestas-sinfonicas',
  name: 'symphony_orchestra',
  description: 'Full symphony orchestra',
  attributes: [
    {
      id: 'orchestra_size',
      name: 'orchestra_size',
      type: 'select',
      required: true,
      options: [
        { value: 'camara', label: 'Chamber Orchestra (20-40 musicians)' },
        { value: 'sinfonica-pequeña', label: 'Small Symphony (40-60 musicians)' },
        { value: 'sinfonica-completa', label: 'Full Symphony (60+ musicians)' }
      ]
    },
    {
      id: 'repertoire_periods',
      name: 'repertoire_periods',
      type: 'multiselect',
      options: [
        { value: 'barroco', label: 'Baroque' },
        { value: 'clasico', label: 'Classical' },
        { value: 'romantico', label: 'Romantic' },
        { value: 'contemporaneo', label: 'Contemporary' },
        { value: 'moderno', label: 'Modern' }
      ]
    },
    {
      id: 'event_type',
      name: 'event_type',
      type: 'multiselect',
      required: true,
      options: [
        { value: 'conciertos-sinfónicos', label: 'Symphony Concerts' },
        { value: 'galas', label: 'Galas' },
        { value: 'ceremonias-oficiales', label: 'Official Ceremonies' },
        { value: 'festivales-clasicos', label: 'Classical Festivals' }
      ]
    },
  ]
}

export const chamberOrchestraService: SubService = {
  id: 'orquesta-camara',
  name: 'chamber_orchestra',
  description: 'Reduced-format chamber orchestra',
  attributes: [
    {
      id: 'chamber_ensemble_size',
      name: 'ensemble_configuration',
      type: 'select',
      required: true,
      options: [
        { value: 'cuerdas-solo', label: 'Strings Only (12-20 musicians)' },
        { value: 'cuerdas-vientos', label: 'Strings and Winds (20-30 musicians)' },
        { value: 'formacion-completa', label: 'Full Formation (30-40 musicians)' }
      ]
    },
    {
      id: 'specialization',
      name: 'specialization',
      type: 'multiselect',
      options: [
        { value: 'barroco', label: 'Baroque Music' },
        { value: 'clasico', label: 'Classical Period' },
        { value: 'contemporaneo', label: 'Contemporary Music' },
        { value: 'crossover', label: 'Crossover' }
      ]
    },
    {
      id: 'event_type',
      name: 'event_type',
      type: 'multiselect',
      required: true,
      options: [
        { value: 'conciertos-camara', label: 'Chamber Concerts' },
        { value: 'eventos-intimos', label: 'Intimate Events' },
        { value: 'ceremonias-elegantes', label: 'Elegant Ceremonies' },
        { value: 'recitales', label: 'Recitals' }
      ]
    },
  ]
}

export const bandaOrchestraService: SubService = {
  id: 'banda-orquestal',
  name: 'symphonic_band',
  description: 'Symphonic or concert band',
  attributes: [
    {
      id: 'repertoire_style',
      name: 'repertoire_style',
      type: 'multiselect',
      options: [
        { value: 'clasico', label: 'Classical' },
        { value: 'contemporaneo', label: 'Contemporary' },
        { value: 'marchas', label: 'Marches' },
        { value: 'popular', label: 'Popular' }
      ]
    },
    {
      id: 'event_type',
      name: 'event_type',
      type: 'multiselect',
      required: true,
      options: [
        { value: 'conciertos-formales', label: 'Formal Concerts' },
        { value: 'ceremonias-oficiales', label: 'Official Ceremonies' },
        { value: 'eventos-culturales', label: 'Cultural Events' },
        { value: 'festivales', label: 'Festivals' }
      ]
    },
  ]
}

export const marimbaEnsembleService: SubService = {
  id: 'marimbas',
  name: 'marimba_ensemble',
  description: 'Traditional marimba ensemble',
  attributes: [
    {
      id: 'marimba_ensemble_size',
      name: 'ensemble_size',
      type: 'select',
      required: true,
      options: [
        { value: 'duo', label: 'Marimba Duo' },
        { value: 'trio', label: 'Marimba Trio' },
        { value: 'cuarteto', label: 'Marimba Quartet' },
        { value: 'ensamble', label: 'Full Ensemble' }
      ]
    },
    {
      id: 'repertoire_style',
      name: 'repertoire_style',
      type: 'multiselect',
      options: [
        { value: 'clasico', label: 'Classical' },
        { value: 'folclorico', label: 'Folkloric' },
        { value: 'contemporaneo', label: 'Contemporary' },
        { value: 'latin', label: 'Latin American' }
      ]
    },
    {
      id: 'event_type',
      name: 'event_type',
      type: 'multiselect',
      required: true,
      options: [
        { value: 'conciertos', label: 'Concerts' },
        { value: 'eventos-culturales', label: 'Cultural Events' },
        { value: 'celebraciones-tradicionales', label: 'Traditional Celebrations' },
        { value: 'bodas', label: 'Weddings' }
      ]
    },
  ]
}
