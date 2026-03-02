import { ServiceItem } from '../../../types/serviceTaxonomy.types'

/**
 * Marketing Digital Musical - Digital marketing and promotion services
 */
export const digitalMarketingItem: ServiceItem = {
  id: 'marketing-digital',
  name: 'digital_music_marketing',
  subServices: [
    {
      id: 'redes-sociales',
      name: 'social_media_management',
      attributes: []
    },
    {
      id: 'contenido-audiovisual',
      name: 'audiovisual_content_creation',
      attributes: []
    },
    {
      id: 'pagina-web',
      name: 'website_development',
      attributes: []
    },
    {
      id: 'campañas-publicitarias',
      name: 'digital_advertising_campaigns',
      attributes: []
    }
  ]
}
