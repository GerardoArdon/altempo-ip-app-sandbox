import { ServiceItem } from '../../../types/serviceTaxonomy.types'

/**
 * Promoción y Distribución Musical - Music promotion and distribution services
 */
export const promotionDistributionItem: ServiceItem = {
  id: 'promocion-distribucion',
  name: 'music_promotion_distribution',
  subServices: [
    {
      id: 'distribucion-digital',
      name: 'digital_distribution',
      attributes: []
    },
    {
      id: 'promocion-radial',
      name: 'radio_promotion',
      attributes: []
    },
    {
      id: 'prensa-musical',
      name: 'press_public_relations',
      attributes: []
    },
    {
      id: 'booking-eventos',
      name: 'booking_event_management',
      attributes: []
    }
  ]
}
