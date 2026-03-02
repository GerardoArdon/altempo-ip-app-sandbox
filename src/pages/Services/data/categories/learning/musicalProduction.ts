import { ServiceItem } from '../../../types/serviceTaxonomy.types'

/**
 * Musical Production and Creation
 */
export const musicalProductionItem: ServiceItem = {
  id: 'produccion-musical',
  name: 'musical_production',
  description: 'Professional music production techniques and tools',
  subServices: [
    {
      id: 'grabacion-estudio',
      name: 'studio_recording',
      description: 'Professional recording techniques and processes',
      attributes: [
        {
          id: 'recording_techniques',
          name: 'recording_techniques',
          type: 'multiselect',
          options: [
            { value: 'multitrack', label: 'Multitrack Recording' },
            { value: 'live-recording', label: 'Live Recording' },
            { value: 'overdubbing', label: 'Overdubbing' },
            { value: 'acoustic-treatment', label: 'Acoustic Treatment' }
          ]
        }
      ]
    },
    {
      id: 'mezcla-mastering',
      name: 'mixing_mastering',
      description: 'Post-production and finalization of musical projects',
      attributes: [
        {
          id: 'mixing_specialties',
          name: 'mixing_specialties',
          type: 'multiselect',
          options: [
            { value: 'voces', label: 'Vocal Mixing' },
            { value: 'instrumentos', label: 'Instrument Mixing' },
            { value: 'drums', label: 'Drum Processing' },
            { value: 'master-bus', label: 'Master Bus Processing' }
          ]
        },
        {
          id: 'mastering_services',
          name: 'mastering_services',
          type: 'multiselect',
          options: [
            { value: 'stereo-mastering', label: 'Stereo Mastering' },
            { value: 'stem-mastering', label: 'Stem Mastering' },
            { value: 'vinyl-mastering', label: 'Vinyl Mastering' },
            { value: 'streaming-mastering', label: 'Streaming Mastering' }
          ]
        }
      ]
    },
    {
      id: 'produccion-generos-especificos',
      name: 'genre_specific_production',
      description: 'Specialization in particular musical genres',
      attributes: [
        {
          id: 'musical_genres',
          name: 'musical_genres',
          type: 'multiselect',
          options: [
            { value: 'rock', label: 'Rock' },
            { value: 'pop', label: 'Pop' },
            { value: 'jazz', label: 'Jazz' },
            { value: 'classical', label: 'Classical' },
            { value: 'electronic', label: 'Electronic' },
            { value: 'hip-hop', label: 'Hip-Hop' },
            { value: 'latin', label: 'Latin Music' },
            { value: 'folk', label: 'Folk' }
          ]
        }
      ]
    }
  ]
}
