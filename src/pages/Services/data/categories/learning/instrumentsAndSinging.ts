import { ServiceItem } from '../../../types/serviceTaxonomy.types'

/**
 * Development of musical instruments and singing learning
 */
export const instrumentsAndSingingItem: ServiceItem = {
  id: 'desarrollo-aprendizaje-instrumentos-canto',
  name: 'musical_instrument_singing_development',
  description: 'Comprehensive development of instrumental and vocal learning',
  subServices: [
    {
      id: 'instrumento-musical',
      name: 'musical_instrument',
      description: 'Specialized classes by instrument',
      attributes: [
        {
          id: 'instrument_type',
          name: 'instrument_type',
          type: 'multiselect',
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
          id: 'skill_level',
          name: 'skill_levels',
          type: 'multiselect',
          required: true,
          options: [
            { value: 'principiante', label: 'Beginner' },
            { value: 'intermedio', label: 'Intermediate' },
            { value: 'avanzado', label: 'Advanced' },
            { value: 'profesional', label: 'Professional' }
          ]
        },
        {
          id: 'teaching_mode',
          name: 'teaching_mode',
          type: 'select',
          required: true,
          options: [
            { value: 'presencial', label: 'In-person' },
            { value: 'virtual', label: 'Virtual' },
            { value: 'hibrido', label: 'Hybrid' }
          ]
        },
        {
          id: 'group_size',
          name: 'group_size',
          type: 'select',
          options: [
            { value: 'individual', label: 'Individual (1 person)' },
            { value: 'duo', label: 'Duo (2 people)' },
            { value: 'grupal-pequeño', label: 'Small group (3-5 people)' },
            { value: 'grupal-grande', label: 'Large group (6+ people)' }
          ],
          defaultValue: 'individual'
        }
      ]
    },
    {
      id: 'canto',
      name: 'singing',
      description: 'Development of vocal skills and singing techniques',
      attributes: [
        {
          id: 'vocal_style',
          name: 'vocal_style',
          type: 'multiselect',
          options: [
            { value: 'clasico', label: 'Classical' },
            { value: 'pop', label: 'Pop' },
            { value: 'rock', label: 'Rock' },
            { value: 'jazz', label: 'Jazz' },
            { value: 'opera', label: 'Opera' },
            { value: 'musical-theatre', label: 'Musical Theatre' },
            { value: 'folclorico', label: 'Folk' },
            { value: 'r-and-b', label: 'R&B' },
            { value: 'gospel', label: 'Gospel' }
          ]
        },
        {
          id: 'age_group',
          name: 'age_group',
          type: 'multiselect',
          options: [
            { value: 'niños', label: 'Children (5-12 years)' },
            { value: 'adolescentes', label: 'Teenagers (13-17 years)' },
            { value: 'adultos', label: 'Adults (18+ years)' },
            { value: 'adultos-mayores', label: 'Seniors (65+ years)' }
          ]
        },
        {
          id: 'skill_level',
          name: 'skill_levels',
          type: 'multiselect',
          required: true,
          options: [
            { value: 'principiante', label: 'Beginner' },
            { value: 'intermedio', label: 'Intermediate' },
            { value: 'avanzado', label: 'Advanced' },
            { value: 'profesional', label: 'Professional' }
          ]
        },
        {
          id: 'teaching_mode',
          name: 'teaching_mode',
          type: 'select',
          required: true,
          options: [
            { value: 'presencial', label: 'In-person' },
            { value: 'virtual', label: 'Virtual' },
            { value: 'hibrido', label: 'Hybrid' }
          ]
        }
      ]
    }
  ]
}
