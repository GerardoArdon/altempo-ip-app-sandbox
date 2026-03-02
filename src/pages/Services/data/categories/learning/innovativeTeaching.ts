import { ServiceItem } from '../../../types/serviceTaxonomy.types'

/**
 * Innovation in Musical Teaching with Interactive Tools
 */
export const innovativeTeachingItem: ServiceItem = {
  id: 'metodologias-innovadoras-ensenanza',
  name: 'innovative_teaching_methodologies',
  description: 'Innovative approaches to music education',
  subServices: [
    {
      id: 'pedagogia-musical-infantil',
      name: 'child_music_pedagogy',
      description: 'Specialized methodologies for children',
      attributes: [
        {
          id: 'age_groups',
          name: 'age_groups',
          type: 'multiselect',
          options: [
            { value: 'primera-infancia', label: 'Early Childhood (0-3 years)' },
            { value: 'preescolar', label: 'Preschool (4-5 years)' },
            { value: 'escolar-temprano', label: 'Early School (6-8 years)' },
            { value: 'escolar-medio', label: 'Middle School (9-12 years)' }
          ]
        }
      ]
    },
    {
      id: 'musica-terapia-educativa',
      name: 'music_educational_therapy',
      description: 'Therapeutic use of music in education',
      attributes: [
        {
          id: 'therapeutic_approaches',
          name: 'therapeutic_approaches',
          type: 'multiselect',
          options: [
            { value: 'atencion', label: 'Attention Development' },
            { value: 'memoria', label: 'Memory Improvement' },
            { value: 'coordinacion', label: 'Motor Coordination' },
            { value: 'expresion-emocional', label: 'Emotional Expression' }
          ]
        }
      ]
    },
    {
      id: 'tecnologia-educacion-musical',
      name: 'technology_in_music_education',
      description: 'Integration of technology in music teaching',
      attributes: [
        {
          id: 'digital_tools',
          name: 'digital_tools',
          type: 'multiselect',
          options: [
            { value: 'apps-moviles', label: 'Mobile Apps' },
            { value: 'software-educativo', label: 'Educational Software' },
            { value: 'plataformas-online', label: 'Online Platforms' },
            { value: 'realidad-aumentada', label: 'Augmented Reality' },
            { value: 'inteligencia-artificial', label: 'Artificial Intelligence' }
          ]
        }
      ]
    }
  ]
}
