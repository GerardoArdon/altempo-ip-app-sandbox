import { SubService } from '../../../../types/serviceTaxonomy.types'

/**
 * Traditional Groups - Batucada and Mariachi
 */

export const batucadaService: SubService = {
  id: 'batucada',
  name: 'batucada',
  description: 'Brazilian percussion group',
  attributes: [
    {
      id: 'group_size',
      name: 'group_size',
      type: 'select',
      required: true,
      options: [
        { value: 'pequeña', label: 'Small (6-10 musicians)' },
        { value: 'mediana', label: 'Medium (11-20 musicians)' },
        { value: 'grande', label: 'Large (21+ musicians)' }
      ]
    },
    {
      id: 'event_type',
      name: 'event_type',
      type: 'multiselect',
      required: true,
      options: [
        { value: 'carnavales', label: 'Carnivals' },
        { value: 'fiestas-populares', label: 'Popular Festivals' },
        { value: 'eventos-culturales', label: 'Cultural Events' },
        { value: 'celebraciones-brasileñas', label: 'Brazilian Celebrations' }
      ]
    },
  ]
}

export const mariachiService: SubService = {
  id: 'agrupacion-mariachi',
  name: 'mariachi_group',
  description: 'Traditional Mexican mariachi ensemble',
  attributes: [
    {
      id: 'mariachi_size',
      name: 'mariachi_size',
      type: 'select',
      required: true,
      options: [
        { value: 'tradicional', label: 'Traditional (6-8 musicians)' },
        { value: 'grande', label: 'Large (9-12 musicians)' },
        { value: 'completo', label: 'Full (13+ musicians)' }
      ]
    },
    {
      id: 'repertoire',
      name: 'repertoire',
      type: 'multiselect',
      options: [
        { value: 'rancheras', label: 'Rancheras' },
        { value: 'boleros', label: 'Boleros' },
        { value: 'corridos', label: 'Corridos' },
        { value: 'huapangos', label: 'Huapangos' },
        { value: 'sones', label: 'Sones' }
      ]
    },
    {
      id: 'event_type',
      name: 'event_type',
      type: 'multiselect',
      required: true,
      options: [
        { value: 'serenatas', label: 'Serenades' },
        { value: 'bodas', label: 'Weddings' },
        { value: 'fiestas-mexicanas', label: 'Mexican Festivals' },
        { value: 'celebraciones-familiares', label: 'Family Celebrations' }
      ]
    },
  ]
}
