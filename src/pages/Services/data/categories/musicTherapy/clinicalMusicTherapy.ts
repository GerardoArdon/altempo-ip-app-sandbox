import { ServiceItem } from '../../../types/serviceTaxonomy.types'

/**
 * Musicoterapia Clínica - Clinical music therapy services
 */
export const clinicalMusicTherapyItem: ServiceItem = {
  id: 'musicoterapia-clinica',
  name: 'clinical_music_therapy',
  subServices: [
    {
      id: 'terapia-individual',
      name: 'individual_sessions',
      attributes: []
    },
    {
      id: 'terapia-grupal',
      name: 'group_sessions',
      attributes: []
    },
    {
      id: 'terapia-familiar',
      name: 'family_therapy',
      attributes: []
    },
    {
      id: 'evaluacion-musicoterapeutica',
      name: 'music_therapy_assessment',
      attributes: []
    }
  ]
}
