import { ServiceItem } from '../../../types/serviceTaxonomy.types'

/**
 * Music Theory and Ear Training
 */
export const musicTheoryItem: ServiceItem = {
  id: 'teoria-musical-entrenamiento-auditivo',
  name: 'music_theory_ear_training',
  description: 'Theoretical foundations and musical ear development',
  subServices: [
    {
      id: 'teoria-musical',
      name: 'music_theory',
      description: 'Fundamentals and theoretical concepts of music',
      attributes: [
        {
          id: 'theory_topics',
          name: 'theory_topics',
          type: 'multiselect',
          options: [
            { value: 'escalas', label: 'Scales' },
            { value: 'acordes', label: 'Chords' },
            { value: 'progresiones-armonicas', label: 'Harmonic Progressions' },
            { value: 'analisis-musical', label: 'Musical Analysis' },
            { value: 'contrapunto', label: 'Counterpoint' },
            { value: 'formas-musicales', label: 'Musical Forms' }
          ]
        }
      ]
    },
    {
      id: 'lectura-ritmica-melodica',
      name: 'rhythmic_melodic_reading',
      description: 'Development of musical reading skills',
      attributes: [
        {
          id: 'reading_levels',
          name: 'reading_levels',
          type: 'multiselect',
          options: [
            { value: 'principiante', label: 'Beginner' },
            { value: 'intermedio', label: 'Intermediate' },
            { value: 'avanzado', label: 'Advanced' }
          ]
        },
        {
          id: 'notation_types',
          name: 'notation_types',
          type: 'multiselect',
          options: [
            { value: 'pentagrama-tradicional', label: 'Traditional Staff' },
            { value: 'cifrado-americano', label: 'Chord Symbols' },
            { value: 'tablatura', label: 'Tablature' }
          ]
        }
      ]
    },
    {
      id: 'entrenamiento-auditivo',
      name: 'ear_training',
      description: 'Musical ear development and auditory recognition',
      attributes: [
        {
          id: 'ear_training_skills',
          name: 'ear_training_skills',
          type: 'multiselect',
          options: [
            { value: 'reconocimiento-intervalos', label: 'Interval Recognition' },
            { value: 'reconocimiento-acordes', label: 'Chord Recognition' },
            { value: 'reconocimiento-escalas', label: 'Scale Recognition' },
            { value: 'dictado-melodico', label: 'Melodic Dictation' },
            { value: 'dictado-ritmico', label: 'Rhythmic Dictation' }
          ]
        }
      ]
    }
  ]
}
