import { ServiceCategory } from '../../../types/serviceTaxonomy.types'

// Import service items
import { digitalMarketingItem } from './digitalMarketing'
import { promotionDistributionItem } from './promotionDistribution'

/**
 * Marketing Musical Category - Marketing and promotion services for musicians
 */
export const musicalMarketingCategory: ServiceCategory = {
  id: 'marketing-musical',
  name: 'musical_marketing',
  description: 'Marketing and promotion services for musicians',
  icon: '📢',
  color: '#10B981',
  serviceItems: [
    digitalMarketingItem,
    promotionDistributionItem
  ]
}
