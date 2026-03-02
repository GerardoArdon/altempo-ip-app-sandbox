import { ServiceItem } from '../../../types/serviceTaxonomy.types'

/**
 * Composition and Arrangements for Musical Bands
 */
export const compositionArrangementsItem: ServiceItem = {
  id: 'composicion-arreglos',
  name: 'composition_arrangements',
  description: 'Development of composition skills and musical arrangement creation',
  subServices: [
    {
      id: 'composicion-instrumental',
      name: 'instrumental_composition',
      description: 'Creation of original instrumental works',
      attributes: [
        {
          id: 'composition_genres',
          name: 'composition_genres',
          type: 'multiselect',
          options: [
            { value: 'rock', label: 'Rock' },
            { value: 'pop', label: 'Pop' },
            { value: 'jazz', label: 'Jazz' },
            { value: 'clasica', label: 'Classical' },
            { value: 'folk', label: 'Folk' },
            { value: 'blues', label: 'Blues' },
            { value: 'latin', label: 'Latin' }
          ]
        }
      ]
    },
    {
      id: 'composicion-vocal',
      name: 'vocal_composition',
      description: 'Composition of vocal works and songs',
      attributes: [
        {
          id: 'vocal_styles',
          name: 'vocal_styles',
          type: 'multiselect',
          options: [
            { value: 'pop', label: 'Pop' },
            { value: 'rock', label: 'Rock' },
            { value: 'jazz', label: 'Jazz' },
            { value: 'clasico', label: 'Classical' },
            { value: 'folclorico', label: 'Folk' }
          ]
        }
      ]
    },
    {
      id: 'arreglos-musicales',
      name: 'musical_arrangements',
      description: 'Adaptation and arrangement of existing musical works',
      attributes: [
        {
          id: 'ensemble_types',
          name: 'ensemble_types',
          type: 'multiselect',
          options: [
            { value: 'banda-rock', label: 'Rock Band' },
            { value: 'orquesta', label: 'Orchestra' },
            { value: 'big-band', label: 'Big Band' },
            { value: 'cuarteto-cuerdas', label: 'String Quartet' },
            { value: 'conjunto-jazz', label: 'Jazz Ensemble' },
            { value: 'coro', label: 'Choir' }
          ]
        }
      ]
    },
    {
      id: 'composicion-bandas-sonoras',
      name: 'soundtrack_composition',
      description: 'Music for film, TV, and audiovisual media',
      attributes: [
        {
          id: 'audiovisual_formats',
          name: 'audiovisual_formats',
          type: 'multiselect',
          options: [
            { value: 'largometrajes', label: 'Feature Films' },
            { value: 'cortometrajes', label: 'Short Films' },
            { value: 'documentales', label: 'Documentaries' },
            { value: 'series-tv', label: 'TV Series' },
            { value: 'videojuegos', label: 'Video Games' },
            { value: 'publicidad', label: 'Advertising' }
          ]
        }
      ]
    }
  ]
}
