import { SubService } from '../../../../types/serviceTaxonomy.types'

/**
 * Vocalist and instrumental soloist - Vocalist with instrumental accompaniment
 */
export const vocalInstrumentalSoloistService: SubService = {
  id: 'vocalista-instrumentalista-solista',
  name: 'vocal_instrumental_soloist',
  description: 'Vocalist who accompanies themselves on an instrument',
  attributes: [
    {
      id: 'accompaniment_instrument',
      name: 'accompaniment_instrument',
      type: 'select',
      required: true,
      options: [
        { value: 'guitarra-clasica', label: 'Classical Guitar' },
        { value: 'guitarra-popular', label: 'Acoustic Guitar' },
        { value: 'piano', label: 'Piano' },
        { value: 'teclado', label: 'Keyboard' },
        { value: 'ukelele', label: 'Ukulele' }
      ]
    },
    {
      id: 'vocal_style',
      name: 'vocal_style',
      type: 'multiselect',
      options: [
        { value: 'pop', label: 'Pop' },
        { value: 'jazz', label: 'Jazz' },
        { value: 'bossa-nova', label: 'Bossa Nova' },
        { value: 'boleros', label: 'Boleros' },
        { value: 'baladas', label: 'Ballads' },
        { value: 'folk', label: 'Folk' },
        { value: 'soul', label: 'Soul' },
        { value: 'r-and-b', label: 'R&B' }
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
        { value: 'serenatas', label: 'Serenades' },
        { value: 'celebraciones-privadas', label: 'Private Celebrations' }
      ]
    },
  ]
}
