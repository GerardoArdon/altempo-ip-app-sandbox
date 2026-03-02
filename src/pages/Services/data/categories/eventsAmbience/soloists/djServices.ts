import { SubService } from '../../../../types/serviceTaxonomy.types'

/**
 * DJ / Music producer - DJ and music production services
 */
export const djService: SubService = {
  id: 'dj-productor-musical',
  name: 'dj_music_producer',
  description: 'DJ services for events and ambience',
  attributes: [
    {
      id: 'dj_specialization',
      name: 'dj_specialization',
      type: 'select',
      required: true,
      options: [
        { value: 'dj', label: 'DJ' }
      ]
    },
    {
      id: 'music_genres',
      name: 'music_genres',
      type: 'multiselect',
      required: true,
      options: [
        { value: 'pop', label: 'Pop' },
        { value: 'rock', label: 'Rock' },
        { value: 'electronic', label: 'Electronic' },
        { value: 'house', label: 'House' },
        { value: 'techno', label: 'Techno' },
        { value: 'hip-hop', label: 'Hip-Hop' },
        { value: 'reggaeton', label: 'Reggaeton' },
        { value: 'salsa', label: 'Salsa' },
        { value: 'merengue', label: 'Merengue' },
        { value: 'bachata', label: 'Bachata' },
        { value: 'cumbia', label: 'Cumbia' },
        { value: 'retro', label: 'Retro' },
        { value: 'jazz', label: 'Jazz' },
        { value: 'lounge', label: 'Lounge' }
      ]
    },
    {
      id: 'event_type',
      name: 'event_type',
      type: 'multiselect',
      required: true,
      options: [
        { value: 'bodas', label: 'Weddings' },
        { value: 'fiestas-privadas', label: 'Private Parties' },
        { value: 'eventos-corporativos', label: 'Corporate Events' },
        { value: 'discotecas', label: 'Nightclubs' },
        { value: 'bares', label: 'Bars' },
        { value: 'clubs', label: 'Clubs' },
        { value: 'festivales', label: 'Festivals' },
        { value: 'quinceañeros', label: 'Quinceañeras' },
        { value: 'graduaciones', label: 'Graduations' }
      ]
    },
    {
      id: 'equipment_included',
      name: 'equipment_included',
      type: 'multiselect',
      options: [
        { value: 'sonido-basico', label: 'Basic Sound' },
        { value: 'sonido-profesional', label: 'Professional Sound' },
        { value: 'iluminacion-basica', label: 'Basic Lighting' },
        { value: 'iluminacion-profesional', label: 'Professional Lighting' },
        { value: 'microfonos', label: 'Microphones' },
        { value: 'humo-efectos', label: 'Smoke Machine and Effects' }
      ]
    },
  ]
}
