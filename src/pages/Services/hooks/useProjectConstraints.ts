import { useMemo } from 'react'
import { useAuthStore } from '@/store/authStore'
import { useMembersStore } from '@/pages/Members/store/useMembersStore'
import { ServiceItem, ServiceCategory } from '../types/serviceTaxonomy.types'
import i18n from '@/locales/i18n'

export interface ProjectConstraints {
  projectType: 'INDIVIDUAL' | 'GROUP' | null
  memberCount: number
  canAccessSoloists: boolean
  canAccessDynamicGroups: boolean
  canAccessSpecializedGroups: boolean
  allowedDynamicGroupSizes: string[]
}

export const useProjectConstraints = () => {
  const { user, musicProjectId } = useAuthStore()
  const { members } = useMembersStore()

  const constraints: ProjectConstraints = useMemo(() => {
    // Find current music project
    const currentProject = user?.music_project?.find(mp => mp.id === musicProjectId)
    
    if (!currentProject) {
      console.warn('No current project found for constraints')
      return {
        projectType: null,
        memberCount: 0,
        canAccessSoloists: false,
        canAccessDynamicGroups: false,
        canAccessSpecializedGroups: false,
        allowedDynamicGroupSizes: []
      }
    }

    const projectType = currentProject.project_type?.name as 'INDIVIDUAL' | 'GROUP' | undefined
    const memberCount = currentProject.members?.length || members.length || 1

    // Define business rules
    const isIndividual = projectType === 'INDIVIDUAL'
    const isGroup = projectType === 'GROUP'

    const result = {
      projectType: projectType || null,
      memberCount,
      canAccessSoloists: isIndividual,
      canAccessDynamicGroups: isGroup,
      canAccessSpecializedGroups: isGroup,
      allowedDynamicGroupSizes: isGroup ? getDynamicGroupSizesForMemberCount(memberCount) : []
    }

    
    return result
  }, [user, musicProjectId, members])

  const filterServiceItems = (category: ServiceCategory): ServiceCategory => {
    if (category.id !== 'eventos-ambientacion') {
      // No filtering for other categories
      return category
    }

    const filteredServiceItems = category.serviceItems.filter(item => {
      // Soloist performances - only for INDIVIDUAL projects
      if (item.id === 'presentaciones-vivo-ambientacion-produccion-corporativa-solistas') {
        return constraints.canAccessSoloists
      }
      
      // Dynamic group performances - only for GROUP projects
      if (item.id === 'presentaciones-vivo-ambientacion-produccion-corporativa-grupos-dinamicos') {
        return constraints.canAccessDynamicGroups
      }
      
      // Specialized group performances - only for GROUP projects
      if (item.id === 'presentaciones-vivo-ambientacion-produccion-corporativa-grupos-especializados') {
        return constraints.canAccessSpecializedGroups
      }
      
      return true // Allow other items
    })

    return {
      ...category,
      serviceItems: filteredServiceItems
    }
  }

  const filterSubServices = (categoryId: string, serviceItem: ServiceItem): ServiceItem => {
    if (categoryId !== 'eventos-ambientacion' || 
        serviceItem.id !== 'presentaciones-vivo-ambientacion-produccion-corporativa-grupos-dinamicos') {
      // No filtering for non-dynamic group services
      return serviceItem
    }

    // Filter dynamic group sub-services based on member count
    const filteredSubServices = serviceItem.subServices.filter(subService => {
      return constraints.allowedDynamicGroupSizes.includes(subService.id)
    })

    return {
      ...serviceItem,
      subServices: filteredSubServices
    }
  }

  const getProjectValidationMessage = (): string | null => {
    if (!constraints.projectType) {
      return i18n.t('formV2.constraints.noProjectType', { ns: 'services' })
    }

    if (constraints.projectType === 'INDIVIDUAL') {
      return i18n.t('formV2.constraints.individualRestriction', { ns: 'services' })
    }

    if (constraints.projectType === 'GROUP') {
      return i18n.t('formV2.constraints.groupAccess', { 
        ns: 'services',
        count: constraints.memberCount 
      })
    }

    return null
  }

  return {
    constraints,
    filterServiceItems,
    filterSubServices,
    getProjectValidationMessage
  }
}

// Helper function to map member count to allowed dynamic group sizes
function getDynamicGroupSizesForMemberCount(memberCount: number): string[] {
  const sizeMapping: Record<number, string> = {
    2: 'dueto',
    3: 'trio', 
    4: 'cuarteto',
    5: 'quinteto',
    6: 'sexteto',
    7: 'siete-musicos',
    8: 'ocho-musicos',
    9: 'nueve-musicos',
    10: 'diez-musicos'
  }

  const allowedSizes: string[] = []
  
  // Allow all sizes up to and including the member count
  for (let i = 2; i <= Math.min(memberCount, 10); i++) {
    if (sizeMapping[i]) {
      allowedSizes.push(sizeMapping[i])
    }
  }
  
  // If member count is greater than 10, allow all sizes
  if (memberCount > 10) {
    return Object.values(sizeMapping)
  }
  
  return allowedSizes
}
