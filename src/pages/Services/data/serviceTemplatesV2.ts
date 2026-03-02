import { ServiceTemplate } from '../types/serviceTaxonomy.types'

/**
 * Plantillas de Servicios - Preestablecidos de inicio rápido usando nueva taxonomía
 * Estas proporcionan ServiceFormData prellenado para tipos de servicios comunes
 */

export const getServiceTemplates = (t: (key: string) => string): ServiceTemplate[] => [
  {
    id: 'guitar-lessons-basic',
    name: t('templates.guitar-lessons-basic.name'),
    description: t('templates.guitar-lessons-basic.description'),
    categoryId: 'aprendizaje',
    serviceItemId: 'desarrollo-aprendizaje-instrumentos-canto',
    subServiceId: 'instrumento-musical',
    defaultData: {
      categoryId: 'aprendizaje',
      serviceItemId: 'desarrollo-aprendizaje-instrumentos-canto',
      subServiceId: 'instrumento-musical',
      title: t('templates.guitar-lessons-basic.title'),
      description: t('templates.guitar-lessons-basic.serviceDescription'),
      price: 50,
      currency: 'USD',
      attributes: {
        instrument_type: 'guitarra-acustica',
        skill_level: ['principiante'],
        teaching_mode: 'hibrido',
        session_duration: 60,
        group_size: 'individual'
      }
    },
    isPopular: true
  },
  {
    id: 'piano-lessons-classical',
    name: t('templates.piano-lessons-classical.name'),
    description: t('templates.piano-lessons-classical.description'),
    categoryId: 'aprendizaje',
    serviceItemId: 'desarrollo-aprendizaje-instrumentos-canto',
    subServiceId: 'instrumento-musical',
    defaultData: {
      categoryId: 'aprendizaje',
      serviceItemId: 'desarrollo-aprendizaje-instrumentos-canto',
      subServiceId: 'instrumento-musical',
      title: t('templates.piano-lessons-classical.title'),
      description: t('templates.piano-lessons-classical.serviceDescription'),
      price: 70,
      currency: 'USD',
      attributes: {
        instrument_type: 'piano',
        skill_level: ['principiante', 'intermedio', 'avanzado'],
        teaching_mode: 'presencial',
        session_duration: 60,
        group_size: 'individual'
      }
    },
    isPopular: true
  },
  {
    id: 'electronic-music-production',
    name: t('templates.electronic-music-production.name'),
    description: t('templates.electronic-music-production.description'),
    categoryId: 'aprendizaje',
    serviceItemId: 'creacion-musica-electronica',
    subServiceId: 'produccion-musical-electronica',
    defaultData: {
      categoryId: 'aprendizaje',
      serviceItemId: 'creacion-musica-electronica',
      subServiceId: 'produccion-musical-electronica',
      title: t('templates.electronic-music-production.title'),
      description: t('templates.electronic-music-production.serviceDescription'),
      price: 100,
      currency: 'USD',
      attributes: {
        software: ['ableton-live', 'logic-pro'],
        production_techniques: ['sintesis', 'sampling', 'programacion-drums']
      }
    },
    isPopular: true
  },
  {
    id: 'vocal-coaching-basic',
    name: t('templates.vocal-coaching-basic.name'),
    description: t('templates.vocal-coaching-basic.description'),
    categoryId: 'aprendizaje',
    serviceItemId: 'desarrollo-aprendizaje-instrumentos-canto',
    subServiceId: 'canto',
    defaultData: {
      categoryId: 'aprendizaje',
      serviceItemId: 'desarrollo-aprendizaje-instrumentos-canto',
      subServiceId: 'canto',
      title: t('templates.vocal-coaching-basic.title'),
      description: t('templates.vocal-coaching-basic.serviceDescription'),
      price: 60,
      currency: 'USD',
      attributes: {
        vocal_style: ['pop', 'clasico'],
        age_group: ['adultos'],
        skill_level: ['principiante', 'intermedio'],
        teaching_mode: 'hibrido'
      }
    },
    isPopular: true
  },
  {
    id: 'mixing-mastering-service',
    name: t('templates.mixing-mastering-service.name'),
    description: t('templates.mixing-mastering-service.description'),
    categoryId: 'aprendizaje',
    serviceItemId: 'produccion-creacion-musical',
    subServiceId: 'mezcla-masterizacion',
    defaultData: {
      categoryId: 'aprendizaje',
      serviceItemId: 'produccion-creacion-musical',
      subServiceId: 'mezcla-masterizacion',
      title: t('templates.mixing-mastering-service.title'),
      description: t('templates.mixing-mastering-service.serviceDescription'),
      price: 150,
      currency: 'USD',
      attributes: {
        mixing_specialties: ['voces', 'instrumentos'],
        mastering_services: ['stereo-mastering', 'streaming-mastering']
      }
    },
    isPopular: true
  },
  {
    id: 'music-theory-fundamentals',
    name: t('templates.music-theory-fundamentals.name'),
    description: t('templates.music-theory-fundamentals.description'),
    categoryId: 'aprendizaje',
    serviceItemId: 'teoria-musical-entrenamiento-auditivo',
    subServiceId: 'teoria-musical',
    defaultData: {
      categoryId: 'aprendizaje',
      serviceItemId: 'teoria-musical-entrenamiento-auditivo',
      subServiceId: 'teoria-musical',
      title: t('templates.music-theory-fundamentals.title'),
      description: t('templates.music-theory-fundamentals.serviceDescription'),
      price: 45,
      currency: 'USD',
      attributes: {
        theory_topics: ['escalas', 'acordes', 'progresiones-armonicas']
      }
    },
    isPopular: false
  }
]

// Keep backward compatibility
export const serviceTemplatesV2 = getServiceTemplates((key: string) => key)

export default serviceTemplatesV2
