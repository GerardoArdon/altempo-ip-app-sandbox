import { ServiceItem } from '../../../types/serviceTaxonomy.types'

/**
 * Electronic Music Creation
 */
export const electronicMusicItem: ServiceItem = {
  id: 'creacion-musica-electronica',
  name: 'electronic_music_creation',
  description: 'Electronic music production and creation',
  subServices: [
    {
      id: 'produccion-musical-electronica',
      name: 'electronic_music_production',
      description: 'Production techniques specific to electronic music',
      attributes: [
        {
          id: 'software',
          name: 'primary_software',
          type: 'multiselect',
          options: [
            { value: 'ableton-live', label: 'Ableton Live' },
            { value: 'logic-pro', label: 'Logic Pro' },
            { value: 'fl-studio', label: 'FL Studio' },
            { value: 'cubase', label: 'Cubase' },
            { value: 'pro-tools', label: 'Pro Tools' },
            { value: 'reaper', label: 'Reaper' },
            { value: 'bitwig', label: 'Bitwig Studio' },
            { value: 'reason', label: 'Reason' }
          ]
        },
        {
          id: 'production_techniques',
          name: 'production_techniques',
          type: 'multiselect',
          options: [
            { value: 'sintesis', label: 'Synthesis' },
            { value: 'sampling', label: 'Sampling' },
            { value: 'programacion-drums', label: 'Drum Programming' },
            { value: 'diseño-sonido', label: 'Sound Design' },
            { value: 'efectos-audio', label: 'Audio Effects' },
            { value: 'arreglos', label: 'Arrangements' }
          ]
        }
      ]
    },
    {
      id: 'improvisacion-live-performance',
      name: 'electronic_music_improvisation_live',
      description: 'Improvisation techniques and live performance',
      attributes: [
        {
          id: 'live_tools',
          name: 'live_tools',
          type: 'multiselect',
          options: [
            { value: 'ableton-live', label: 'Ableton Live' },
            { value: 'controladores-midi', label: 'MIDI Controllers' },
            { value: 'launchpad', label: 'Launchpad' },
            { value: 'sintetizadores', label: 'Synthesizers' },
            { value: 'drum-machines', label: 'Drum Machines' }
          ]
        },
        {
          id: 'performance_style',
          name: 'performance_style',
          type: 'multiselect',
          options: [
            { value: 'dj-set', label: 'DJ Set' },
            { value: 'live-act', label: 'Live Act' },
            { value: 'hybrid', label: 'Hybrid' }
          ]
        }
      ]
    },
    {
      id: 'generos-estilos-electronica',
      name: 'electronic_music_genres_styles',
      description: 'Specialization in different electronic music genres',
      attributes: [
        {
          id: 'electronic_genres',
          name: 'electronic_genres',
          type: 'multiselect',
          options: [
            { value: 'house', label: 'House' },
            { value: 'techno', label: 'Techno' },
            { value: 'trance', label: 'Trance' },
            { value: 'dubstep', label: 'Dubstep' },
            { value: 'drum-and-bass', label: 'Drum & Bass' },
            { value: 'ambient', label: 'Ambient' },
            { value: 'trap', label: 'Trap' },
            { value: 'future-bass', label: 'Future Bass' },
            { value: 'synthwave', label: 'Synthwave' },
            { value: 'garage', label: 'Garage' }
          ]
        }
      ]
    }
  ]
}
