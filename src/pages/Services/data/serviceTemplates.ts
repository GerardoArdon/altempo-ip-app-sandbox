import { ServiceTemplate, TeachingMode, SkillLevel } from '../types/serviceForm.types'

export const serviceTemplates: ServiceTemplate[] = [
  {
    id: 'guitar-lessons',
    name: 'Clases de Guitarra',
    description: 'Clases individuales de guitarra para todos los niveles',
    type: 'teaching',
    defaultData: {
      type: 'teaching',
      subType: 'instrument-lessons',
      title: 'Clases de Guitarra',
      description: 'Clases profesionales de guitarra adaptadas a tu nivel y gustos musicales',
      price: 50,
      currency: 'USD',
      teaching: {
        instrument: 'Guitar',
        skillLevel: ['beginner', 'intermediate', 'advanced'],
        mode: ['in-person', 'online'],
        sessionDuration: 60,
        groupSize: 1,
        materialsIncluded: true,
        curriculum: 'Currículo personalizado basado en los objetivos del estudiante'
      }
    }
  },
  {
    id: 'piano-lessons',
    name: 'Clases de Piano',
    description: 'Instrucción de piano clásico y contemporáneo',
    type: 'teaching',
    defaultData: {
      type: 'teaching',
      subType: 'instrument-lessons',
      title: 'Clases de Piano',
      description: 'Clases integrales de piano que cubren técnica, teoría y repertorio',
      price: 60,
      currency: 'USD',
      teaching: {
        instrument: 'Piano',
        skillLevel: ['beginner', 'intermediate', 'advanced'],
        mode: ['in-person'],
        sessionDuration: 60,
        groupSize: 1,
        materialsIncluded: true
      }
    }
  },
  {
    id: 'studio-recording',
    name: 'Grabación en Estudio',
    description: 'Servicios profesionales de grabación',
    type: 'recording',
    defaultData: {
      type: 'recording',
      subType: 'studio-session',
      title: 'Grabación Profesional en Estudio',
      description: 'Servicios de grabación de alta calidad con equipo profesional y acústica',
      price: 100,
      currency: 'USD',
      recording: {
        studioLocation: 'Estudio de Grabación Profesional',
        equipment: ['Pro Tools', 'SSL Console', 'Neumann Microphones', 'Universal Audio Preamps'],
        hourlyRate: 100,
        trackingServices: true,
        mixingServices: true,
        masteringServices: false,
        genres: ['Rock', 'Pop', 'Jazz', 'Classical']
      }
    }
  },
  {
    id: 'live-performance',
    name: 'Presentación en Vivo',
    description: 'Presentaciones en vivo solista o con banda',
    type: 'performance',
    defaultData: {
      type: 'performance',
      subType: 'solo-performance',
      title: 'Presentación Solista en Vivo',
      description: 'Presentaciones en vivo cautivadoras para eventos, locales y ocasiones especiales',
      price: 500,
      currency: 'USD',
      performance: {
        genres: ['Jazz', 'Blues', 'Acoustic'],
        duration: 120,
        stageRequirements: 'Escenario estándar con tomas de corriente',
        soundSystemRequired: true,
        lightingRequired: false,
        bandSize: 1,
        travelDistance: 50
      }
    }
  },
  {
    id: 'music-production',
    name: 'Producción Musical',
    description: 'Servicios completos de producción musical',
    type: 'recording',
    defaultData: {
      type: 'recording',
      subType: 'production',
      title: 'Producción Musical',
      description: 'Servicio completo de producción musical desde el concepto hasta el master final',
      price: 200,
      currency: 'USD',
      recording: {
        studioLocation: 'Estudio Casero',
        equipment: ['Logic Pro X', 'Native Instruments', 'Focusrite Interface'],
        hourlyRate: 75,
        trackingServices: true,
        mixingServices: true,
        masteringServices: true,
        genres: ['Electronic', 'Pop', 'Hip-Hop', 'R&B']
      }
    }
  }
]

export const serviceTypeOptions = [
  { value: 'teaching', label: 'Enseñanza y Clases', icon: '🎓' },
  { value: 'recording', label: 'Grabación y Producción', icon: '🎙️' },
  { value: 'performance', label: 'Presentación en Vivo', icon: '🎤' },
  { value: 'composition', label: 'Composición y Escritura de Canciones', icon: '✍️' },
  { value: 'mixing', label: 'Mezcla y Masterización', icon: '🎛️' }
]

/*
  --------------------------
  VERTICALES DE SERVICIOS
  --------------------------
*/

export const teachingSubTypes = [
  // Deep-level "Learning" sub-types (Spanish labels provided)
  { value: 'desarrollo-aprendizaje-instrumentos-canto', label: 'Desarrollo del aprendizaje de instrumentos musicales y canto' },
  { value: 'creacion-musica-electronica', label: 'Creación de Música Electrónica' },
  { value: 'produccion-creacion-musical', label: 'Producción y Creación Musical' },
  { value: 'composicion-arreglos-bandas', label: 'Composición y Arreglos para Bandas Musicales' },
  { value: 'teoria-musical-entrenamiento-auditivo', label: 'Teoría Musical y Entrenamiento Auditivo' },
  { value: 'ensambles-grupos-musicales', label: 'Ensambles de Grupos Musicales' },
  { value: 'taller-interpretacion-expresion-vocal', label: 'Taller de Interpretación y Expresión Vocal' },
  { value: 'innovacion-ensenanza-herramientas-interactivas', label: 'Innovación en la Enseñanza Musical con Herramientas Interactivas' },
  { value: 'masterclasses-talleres-expertos', label: 'Masterclasses y Talleres con expertos' },
]

export const recordingSubTypes = [
  { value: 'studio-session', label: 'Grabación en Estudio' },
  { value: 'mixing', label: 'Servicios de Mezcla' },
  { value: 'mastering', label: 'Servicios de Masterización' },
  { value: 'production', label: 'Producción Musical' },
  { value: 'editing', label: 'Edición de Audio' }
]

export const performanceSubTypes = [
  { value: 'solo-performance', label: 'Presentación Solista' },
  { value: 'band-performance', label: 'Presentación con Banda' },
  { value: 'acoustic-set', label: 'Set Acústico' },
  { value: 'dj-set', label: 'Set de DJ' },
  { value: 'session-musician', label: 'Músico de Sesión' }
]

/*
  --------------------------
  FIN/VERTICALES DE SERVICIOS/
  --------------------------
*/

export const instruments = [
  'Guitarra', 'Piano', 'Batería', 'Bajo', 'Violín', 'Saxofón', 'Trompeta', 
  'Flauta', 'Clarinete', 'Voz', 'Ukelele', 'Violonchelo', 'Viola', 'Trombón',
  'Trompa', 'Oboe', 'Fagot', 'Arpa', 'Mandolina', 'Banjo'
]

export const musicGenres = [
  'Rock', 'Pop', 'Jazz', 'Clásica', 'Blues', 'Country', 'Electrónica',
  'Hip-Hop', 'R&B', 'Folk', 'Reggae', 'Punk', 'Metal', 'Alternativa',
  'Indie', 'Funk', 'Soul', 'Gospel', 'Latina', 'Música del Mundo'
]

export const skillLevels: { value: SkillLevel; label: string }[] = [
  { value: 'beginner', label: 'Principiante' },
  { value: 'intermediate', label: 'Intermedio' },
  { value: 'advanced', label: 'Avanzado' },
  { value: 'professional', label: 'Profesional' }
]

export const teachingModes: { value: TeachingMode; label: string }[] = [
  { value: 'online', label: 'En línea' },
  { value: 'in-person', label: 'Presencial' },
  { value: 'hybrid', label: 'Híbrido' }
]

export const defaultAvailability = {
  schedule: [
    { day: 'Monday', startTime: '09:00', endTime: '17:00', available: true },
    { day: 'Tuesday', startTime: '09:00', endTime: '17:00', available: true },
    { day: 'Wednesday', startTime: '09:00', endTime: '17:00', available: true },
    { day: 'Thursday', startTime: '09:00', endTime: '17:00', available: true },
    { day: 'Friday', startTime: '09:00', endTime: '17:00', available: true },
    { day: 'Saturday', startTime: '10:00', endTime: '16:00', available: false },
    { day: 'Sunday', startTime: '10:00', endTime: '16:00', available: false }
  ],
  timezone: 'UTC-5',
  bookingAdvance: 24,
  cancellationPolicy: 'Se requiere aviso de 24 horas para cancelaciones'
}

export const currencies = [
  { value: 'USD', label: 'USD ($)', symbol: '$' },
  { value: 'EUR', label: 'EUR (€)', symbol: '€' },
  { value: 'GBP', label: 'GBP (£)', symbol: '£' },
  { value: 'CAD', label: 'CAD ($)', symbol: 'C$' },
  { value: 'AUD', label: 'AUD ($)', symbol: 'A$' }
]
