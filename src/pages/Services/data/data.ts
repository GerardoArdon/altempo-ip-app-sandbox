// Interface for the API service response (matching your JSON structure)
export interface ApiServiceResponse {
  id: number
  music_project: number
  title: string
  description: string
  is_active: boolean
  category: {
    id: number
    name: string
    display_name: string
  }
  item: {
    id: number
    name: string
    display_name: string
  }
  specific_service: {
    id: number
    name: string
    display_name: string
  }
  extra_fields: Record<string, any>
  pricing_intervals: any[]
  created_at: string
  updated_at: string
}

// Helper function to normalize category/service names for translation lookup
const normalizeName = (name: string): string => {
  return name
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '') // Remove accents
    .replace(/\s+/g, '-') // Replace spaces with hyphens
    .trim()
}

// Helper function to translate taxonomy names with multiple fallback strategies
const translateTaxonomy = (
  type: 'categories' | 'services',
  name: string,
  displayName: string,
  t: (key: string) => string
): string => {
  // Strategy 1: Try direct translation key
  const directKey = `taxonomy.${type}.${name}`
  const directTranslation = t(directKey)
  if (directTranslation !== directKey) {
    return directTranslation
  }
  
  // Strategy 2: Try normalized name (e.g., "Aprendizaje musical" -> "aprendizaje-musical")
  const normalizedKey = `taxonomy.${type}.${normalizeName(name)}`
  const normalizedTranslation = t(normalizedKey)
  if (normalizedTranslation !== normalizedKey) {
    return normalizedTranslation
  }
  
  // Strategy 3: Try using display_name as key
  const displayKey = `taxonomy.${type}.${normalizeName(displayName)}`
  const displayTranslation = t(displayKey)
  if (displayTranslation !== displayKey) {
    return displayTranslation
  }
  
  // Fallback: Return display_name as-is
  return displayName
}

// Transform API response to table data format
export const transformServiceData = (services: ApiServiceResponse[], t: (key: string) => string, locale: string = 'es') => {
  return services.map(service => {
    const categoryName = translateTaxonomy('categories', service.category.name, service.category.display_name, t)
    const serviceName = translateTaxonomy('services', service.specific_service.name, service.specific_service.display_name, t)
    
    return {
      [t('page.table.headers.serviceName')]: service.title,
      [t('page.table.headers.category')]: categoryName,
      [t('page.table.headers.specificService')]: serviceName,
      [t('page.table.headers.status')]: service.is_active ? t('page.status.active') : t('page.status.inactive'),
      [t('page.table.headers.registrationDate')]: new Date(service.created_at).toLocaleDateString(locale === 'en' ? 'en-US' : 'es-ES', {
        year: 'numeric',
        month: 'long', 
        day: 'numeric'
      })
    }
  })
}

// Calculate summary statistics from services
export const calculateServiceStats = (services: ApiServiceResponse[], t: (key: string) => string) => {
  const activeServices = services.filter(s => s.is_active).length
  const inactiveServices = services.filter(s => !s.is_active).length
  
  // Find most common category
  const categoryCount = services.reduce((acc, service) => {
    const category = translateTaxonomy('categories', service.category.name, service.category.display_name, t)
    acc[category] = (acc[category] || 0) + 1
    return acc
  }, {} as Record<string, number>)
  
  const mostCommonCategory = Object.entries(categoryCount)
    .sort(([,a], [,b]) => b - a)[0]?.[0] || t('page.stats.none')

  return [
    {
      title: t('page.stats.activeServices'),
      value: activeServices
    },
    {
      title: t('page.stats.inactiveServices'),
      value: inactiveServices
    },
    {
      title: t('page.stats.mostCommonCategory'),
      value: mostCommonCategory
    }
  ]
}

// Updated table headers for real service data
export const getHeaders = (t: (key: string) => string) => [
  t('page.table.headers.serviceName'),
  t('page.table.headers.category'),
  t('page.table.headers.specificService'),
  t('page.table.headers.status'),
  t('page.table.headers.registrationDate')
]

// Legacy mock data (keeping for backwards compatibility)
export const services = [
  {
    title: 'Servicios Activos',
    value: 5
  },
  {
    title: 'Servicios por verificar',
    value: 5
  },
  {
    title: 'Servicio mayor demanda',
    value: 'Director de Orquesta'
  }
]

export const tableData = [
  {
    'Nombre de servicio': 'Saxofonista',
    'Usuarios registrados': 23,
    'Tipo de servicio': 'Presencial',
    'Fecha de registro': 'November 7, 2017',
    Verificado: 'Verificado'
  },
  {
    'Nombre de servicio': 'Violinista',
    'Usuarios registrados': 0,
    'Tipo de servicio': 'Virtual',
    'Fecha de registro': 'May 29, 2017',
    Verificado: 'Sin verificar'
  },
  {
    'Nombre de servicio': 'Cantante',
    'Usuarios registrados': 2,
    'Tipo de servicio': 'Virtual',
    'Fecha de registro': 'July 14, 2015',
    Verificado: 'Verificado'
  },
  {
    'Nombre de servicio': 'Guitarrista',
    'Usuarios registrados': 45,
    'Tipo de servicio': 'Presencial',
    'Fecha de registro': 'February 29, 2012',
    Verificado: 'Verificado'
  },
  {
    'Nombre de servicio': 'Director de Orquesta',
    'Usuarios registrados': 345,
    'Tipo de servicio': 'Virtual',
    'Fecha de registro': 'February 9, 2015',
    Verificado: 'Verificado'
  },
  {
    'Nombre de servicio': 'Escritor',
    'Usuarios registrados': 0,
    'Tipo de servicio': 'Presencial',
    'Fecha de registro': 'February 28, 2018',
    Verificado: 'Sin verificar'
  },
  {
    'Nombre de servicio': 'Baterista',
    'Usuarios registrados': 0,
    'Tipo de servicio': 'Ambos',
    'Fecha de registro': 'March 13, 2014',
    Verificado: 'Sin verificar'
  },
  {
    'Nombre de servicio': 'Trompetista',
    'Usuarios registrados': 0,
    'Tipo de servicio': 'Presencial',
    'Fecha de registro': 'May 6, 2012',
    Verificado: 'Sin verificar'
  },
  {
    'Nombre de servicio': 'Profesor de música',
    'Usuarios registrados': 0,
    'Tipo de servicio': 'Presencial',
    'Fecha de registro': 'October 30, 2017',
    Verificado: 'Sin verificar'
  },
  {
    'Nombre de servicio': 'Producto Musical',
    'Usuarios registrados': 32,
    'Tipo de servicio': 'Presencial',
    'Fecha de registro': 'November 16, 2014',
    Verificado: 'Verificado'
  },
  {
    'Nombre de servicio': 'Pianista',
    'Usuarios registrados': 12,
    'Tipo de servicio': 'Virtual',
    'Fecha de registro': 'April 20, 2016',
    Verificado: 'Verificado'
  },
  {
    'Nombre de servicio': 'Técnico de sonido',
    'Usuarios registrados': 7,
    'Tipo de servicio': 'Presencial',
    'Fecha de registro': 'June 5, 2013',
    Verificado: 'Sin verificar'
  },
  {
    'Nombre de servicio': 'Compositor',
    'Usuarios registrados': 18,
    'Tipo de servicio': 'Virtual',
    'Fecha de registro': 'September 11, 2019',
    Verificado: 'Verificado'
  },
  {
    'Nombre de servicio': 'Productor Musical',
    'Usuarios registrados': 27,
    'Tipo de servicio': 'Ambos',
    'Fecha de registro': 'January 3, 2021',
    Verificado: 'Sin verificar'
  },
  {
    'Nombre de servicio': 'Arreglista',
    'Usuarios registrados': 6,
    'Tipo de servicio': 'Presencial',
    'Fecha de registro': 'December 22, 2016',
    Verificado: 'Verificado'
  }
]

export const serviceOptions = [
  { id: 'aprendizaje', label: 'APRENDIZAJE' },
  { id: 'eventos', label: 'GESTION DE EVENTOS - AMBIENTACION MUSICAL' },
  { id: 'marketing', label: 'MARKETING MUSICAL' },
  { id: 'terapia', label: 'TERAPIA MUSICAL' }
]