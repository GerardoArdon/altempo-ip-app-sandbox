import { SubService } from '../../../../types/serviceTaxonomy.types'

/**
 * Instrumental soloist - Solo instrumental performances
 */
export const instrumentalSoloistService: SubService = {
  id: 'instrumentalista-solista',
  name: 'instrumental_soloist',
  description: 'Musical performances with solo instrumentalists',
  attributes: [
    {
      id: 'instrument_type',
      name: 'instrument_type',
      type: 'select',
      required: true,
      options: [
        // Strings
        { value: 'violin', label: 'Violin' },
        { value: 'viola', label: 'Viola' },
        { value: 'violonchelo', label: 'Cello' },
        { value: 'contrabajo', label: 'Double Bass' },
        { value: 'guitarra-clasica', label: 'Classical Guitar' },
        { value: 'guitarra-popular', label: 'Acoustic Guitar' },
        { value: 'guitarra-electrica', label: 'Electric Guitar' },
        { value: 'bajo', label: 'Bass' },
        { value: 'arpa', label: 'Harp' },
        { value: 'ukelele', label: 'Ukulele' },
        
        // Keyboard
        { value: 'piano', label: 'Piano' },
        { value: 'teclado', label: 'Keyboard' },
        
        // Winds
        { value: 'saxofon', label: 'Saxophone' },
        { value: 'clarinete', label: 'Clarinet' },
        { value: 'flauta-traversa', label: 'Flute' },
        { value: 'flauta-dulce', label: 'Recorder' },
        { value: 'trombon', label: 'Trombone' },
        { value: 'trompeta', label: 'Trumpet' },
        
        // Percussion
        { value: 'bateria', label: 'Drums' },
        { value: 'marimba', label: 'Marimba' },
        { value: 'xilofono', label: 'Xylophone' },
        { value: 'congas', label: 'Congas' },
        { value: 'bongos', label: 'Bongos' },
        
        // Others
        { value: 'otro', label: 'Other instrument' }
      ]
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
        { value: 'inauguraciones', label: 'Inaugurations' },
        { value: 'celebraciones-privadas', label: 'Private Celebrations' }
      ]
    },
    {
      id: 'repertoire',
      name: 'repertoire',
      type: 'multiselect',
      options: [
        { value: 'clasico', label: 'Classical' },
        { value: 'jazz', label: 'Jazz' },
        { value: 'pop', label: 'Pop' },
        { value: 'rock', label: 'Rock' },
        { value: 'bossa-nova', label: 'Bossa Nova' },
        { value: 'boleros', label: 'Boleros' },
        { value: 'instrumental', label: 'Instrumental' },
        { value: 'contemporaneo', label: 'Contemporary' }
      ]
    }
  ]
}
