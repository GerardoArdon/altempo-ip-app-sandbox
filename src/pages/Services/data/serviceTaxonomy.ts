import { ServiceCategory } from '../types/serviceTaxonomy.types'

// Import category files
import { learningCategory } from './categories/learning'
import { eventsAmbienceCategory } from './categories/eventsAmbience'
import { musicalMarketingCategory } from './categories/musicalMarketing'
import { musicTherapyCategory } from './categories/musicTherapy'

/**
 * Service Taxonomy Data - 4-Level Hierarchy
 * Level 1: Category -> Level 2: Item -> Level 3: SubService -> Level 4: Attributes
 * Each category is now in its own file for better organization and maintainability
 */

export const serviceTaxonomy: ServiceCategory[] = [
  learningCategory,
  eventsAmbienceCategory,
  musicalMarketingCategory,
  musicTherapyCategory
]

// Helper functions for 4-level taxonomy navigation
export const getTaxonomyHelpers = () => {
  const getCategory = (categoryId: string) => {
    return serviceTaxonomy.find(cat => cat.id === categoryId)
  }

  const getServiceItem = (categoryId: string, serviceItemId: string) => {
    const category = getCategory(categoryId)
    return category?.serviceItems.find(item => item.id === serviceItemId)
  }

  const getSubService = (categoryId: string, serviceItemId: string, subServiceId: string) => {
    const serviceItem = getServiceItem(categoryId, serviceItemId)
    return serviceItem?.subServices.find(sub => sub.id === subServiceId)
  }

  const getAttributeSpecs = (categoryId: string, serviceItemId: string, subServiceId: string) => {
    const subService = getSubService(categoryId, serviceItemId, subServiceId)
    return subService?.attributes || []
  }

  const getAllSubServices = () => {
    return serviceTaxonomy.flatMap(cat => 
      cat.serviceItems.flatMap(item =>
        item.subServices.map(sub => ({
          ...sub,
          categoryId: cat.id,
          categoryName: cat.name,
          serviceItemId: item.id,
          serviceItemName: item.name
        }))
      )
    )
  }

  const getAllServiceItems = () => {
    return serviceTaxonomy.flatMap(cat =>
      cat.serviceItems.map(item => ({
        ...item,
        categoryId: cat.id,
        categoryName: cat.name
      }))
    )
  }

  return {
    getCategory,
    getServiceItem,
    getSubService,
    getAttributeSpecs,
    getAllSubServices,
    getAllServiceItems
  }
}

export default serviceTaxonomy
