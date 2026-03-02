import { ServiceItem } from '../../../types/serviceTaxonomy.types'

/**
 * Musical Ensembles
 */
export const ensemblesItem: ServiceItem = {
  id: 'ensambles-musica-camara',
  name: 'ensembles_chamber_music',
  description: 'Training in ensembles and chamber music',
  subServices: [
    {
      id: 'ensambles-camara',
      name: 'chamber_ensembles',
      description: 'Training in small instrumental groups',
      attributes: [
        {
          id: 'chamber_types',
          name: 'chamber_types',
          type: 'multiselect',
          options: [
            { value: 'cuarteto-cuerdas', label: 'String Quartet' },
            { value: 'quinteto-vientos', label: 'Wind Quintet' },
            { value: 'trio-piano', label: 'Piano Trio' },
            { value: 'duo-instrumental', label: 'Instrumental Duo' }
          ]
        }
      ]
    },
    {
      id: 'ensambles-vocales',
      name: 'vocal_ensembles',
      description: 'Choirs and vocal groups of different sizes',
      attributes: [
        {
          id: 'vocal_ensemble_size',
          name: 'vocal_ensemble_size',
          type: 'multiselect',
          options: [
            { value: 'cuarteto-vocal', label: 'Vocal Quartet' },
            { value: 'coro-pequeno', label: 'Small Choir (8-15 voices)' },
            { value: 'coro-mediano', label: 'Medium Choir (16-30 voices)' },
            { value: 'coro-grande', label: 'Large Choir (31+ voices)' }
          ]
        }
      ]
    },
    {
      id: 'ensambles-mixtos',
      name: 'mixed_ensembles',
      description: 'Groups combining instruments and voices',
      attributes: [
        {
          id: 'mixed_ensemble_types',
          name: 'mixed_ensemble_types',
          type: 'multiselect',
          options: [
            { value: 'coro-orquesta', label: 'Choir and Orchestra' },
            { value: 'cantantes-banda', label: 'Singers with Band' },
            { value: 'solistas-ensamble', label: 'Soloists with Ensemble' }
          ]
        }
      ]
    }
  ]
}
