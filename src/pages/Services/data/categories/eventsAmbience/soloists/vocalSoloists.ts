import { SubService } from '../../../../types/serviceTaxonomy.types'

/**
 * Vocal soloist - Solo vocal performances
 */
export const vocalSoloistService: SubService = {
  id: 'vocalista-solista',
  name: 'vocal_soloist',
  description: 'Solo vocal performances',
  attributes: [
    {
      id: 'vocal_type',
      name: 'vocal_type',
      type: 'select',
      required: true,
      options: [
        { value: 'lirico-masculino', label: 'Classical singing (male)' },
        { value: 'lirico-femenino', label: 'Classical singing (female)' },
        { value: 'popular-masculino', label: 'Popular singing (male)' },
        { value: 'popular-femenino', label: 'Popular singing (female)' }
      ]
    },
    {
      id: 'vocal_style',
      name: 'vocal_style',
      type: 'multiselect',
      options: [
        { value: 'opera', label: 'Opera' },
        { value: 'zarzuela', label: 'Zarzuela' },
        { value: 'lieder', label: 'Lieder' },
        { value: 'pop', label: 'Pop' },
        { value: 'jazz', label: 'Jazz' },
        { value: 'musical-theatre', label: 'Musical Theatre' },
        { value: 'boleros', label: 'Boleros' },
        { value: 'baladas', label: 'Ballads' },
        { value: 'bel-canto', label: 'Bel Canto' }
      ]
    },
    {
      id: 'accompaniment',
      name: 'accompaniment',
      type: 'select',
      required: true,
      options: [
        { value: 'piano', label: 'Piano' },
        { value: 'orquesta', label: 'Orchestra' },
        { value: 'ensamble-camara', label: 'Chamber Ensemble' },
        { value: 'pista-grabada', label: 'Recorded Track' },
        { value: 'a-capella', label: 'A Cappella' }
      ]
    },
    {
      id: 'event_type',
      name: 'event_type',
      type: 'multiselect',
      required: true,
      options: [
        { value: 'conciertos-clasicos', label: 'Classical Concerts' },
        { value: 'galas', label: 'Galas' },
        { value: 'eventos-culturales', label: 'Cultural Events' },
        { value: 'ceremonias-religiosas', label: 'Religious Ceremonies' },
        { value: 'bodas', label: 'Weddings' },
        { value: 'celebraciones-especiales', label: 'Special Celebrations' }
      ]
    }
  ]
}
