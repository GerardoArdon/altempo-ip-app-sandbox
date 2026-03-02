import { ServiceItem } from '../../../types/serviceTaxonomy.types'

/**
 * Masterclasses and Workshops with experts
 */
export const masterclassesItem: ServiceItem = {
  id: 'masterclass-clases-magistrales',
  name: 'masterclasses',
  description: 'High-level specialized classes with experts',
  subServices: [
    {
      id: 'masterclass-instrumentales',
      name: 'instrumental_masterclasses',
      description: 'Specialized masterclasses by instrument',
      attributes: [
        {
          id: 'instrument_specialties',
          name: 'instrument_specialties',
          type: 'multiselect',
          options: [
            { value: 'piano', label: 'Piano' },
            { value: 'guitarra', label: 'Guitar' },
            { value: 'violin', label: 'Violin' },
            { value: 'bateria', label: 'Drums' },
            { value: 'saxofon', label: 'Saxophone' },
            { value: 'otros-instrumentos', label: 'Other Instruments' }
          ]
        }
      ]
    },
    {
      id: 'masterclass-vocales',
      name: 'vocal_masterclasses',
      description: 'Masterclasses in advanced vocal technique',
      attributes: [
        {
          id: 'vocal_techniques',
          name: 'vocal_techniques',
          type: 'multiselect',
          options: [
            { value: 'tecnica-clasica', label: 'Classical Technique' },
            { value: 'canto-popular', label: 'Popular Singing' },
            { value: 'interpretacion-operistica', label: 'Operatic Interpretation' },
            { value: 'performance-escenica', label: 'Stage Performance' }
          ]
        }
      ]
    },
    {
      id: 'masterclass-composicion',
      name: 'composition_masterclasses',
      description: 'Masterclasses in composition and arrangements',
      attributes: [
        {
          id: 'composition_focus',
          name: 'composition_focus',
          type: 'multiselect',
          options: [
            { value: 'composicion-clasica', label: 'Classical Composition' },
            { value: 'songwriting-comercial', label: 'Commercial Songwriting' },
            { value: 'composicion-cinematografica', label: 'Film Composition' },
            { value: 'arreglos-orquestales', label: 'Orchestral Arrangements' }
          ]
        }
      ]
    },
    {
      id: 'masterclass-direccion',
      name: 'conducting_masterclasses',
      description: 'Masterclasses in choral and orchestral conducting',
      attributes: [
        {
          id: 'conducting_specialties',
          name: 'conducting_specialties',
          type: 'multiselect',
          options: [
            { value: 'direccion-orquestal', label: 'Orchestral Conducting' },
            { value: 'direccion-coral', label: 'Choral Conducting' },
            { value: 'direccion-ensambles', label: 'Ensemble Conducting' },
            { value: 'tecnicas-avanzadas', label: 'Advanced Techniques' }
          ]
        }
      ]
    }
  ]
}
