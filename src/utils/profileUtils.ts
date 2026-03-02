import { AccountTypes } from '@/enums/accountTypes.enum'
import { PermissionLevels, UserActions } from '@/enums/userActions.enum'
import { RouteConfig, UserProfile, ViewActionsPermissions } from '@/types'

export const getInitials = (name: string, maxInitials: number = 2): string => {
  if (!name?.trim()) {
    return ''
  }

  const nameParts = name
    .trim()
    .split(' ')
    .filter((part) => part.length > 0)

  const initials = nameParts
    .slice(0, maxInitials)
    .map((part) => part[0].toUpperCase())
    .join('')

  return initials
}

const PERMISSIONS_BY_ACCOUNT_TYPE: Record<AccountTypes, string[]> = {
  [AccountTypes.MUSICIAN]: [
    'read:availability',
    'read:budgets',
    'read:calendar',
    'read:contracts',
    'read:instruments',
    // 'read:members',
    'read:membership',
    'read:profile',
    'read:referrals',
    'read:services',
    'read:new-services',
    'read:edit-service',
    'read:support',
    'read:edit-profile',
    'read:music',
    'read:order',
    'read:events',
    'read:complete-profile',
    'read:verify-email',
    'read:verify-email-check',
    'read:musician-profile-type',
    'read:musician-public-profile',
    'read:music-project-profiles',
    'read:service-display'
  ],
  [AccountTypes.STUDENT]: [
    'read:availability',
    'read:calendar',
    'read:instruments',
    'read:membership',
    'read:profile',
    'read:referrals',
    'read:support',
    'read:student',
    'read:verify-email',
    'read:verify-email-check',
    'read:musician-public-profile',
    'read:student-waitlist',
  ],
  [AccountTypes.TALENT_HUNTER]: [
    'read:profile',
    'read:edit-profile',
    'read:complete-profile',
    'read:signup-client',
    'read:signup-client-update',
    'read:student',
    'read:order',
    'read:musics',
    'read:payment',
    'read:suscription',
    'read:talent-hunter',
    'read:events',
    'read:verify-email',
    'read:verify-email-check',
    'read:musician-public-profile',
    'read:service-display',
    'read:feedback'
  ]
} as const

export const getPermissionsByAccountType = (
  accountType: AccountTypes,
  musicianMember?: boolean,
  isGroupProject?: boolean
): string[] => {
  let permissions = PERMISSIONS_BY_ACCOUNT_TYPE[accountType] ?? []

  if (accountType === AccountTypes.MUSICIAN && musicianMember) {
    // remove permissions to view edit-profile
    permissions = permissions
    .filter((perm) => perm !== 'read:edit-profile')
    .filter((perm) => perm !== 'read:new-services')
    .filter((perm) => perm !== 'read:edit-service')
  }

  // Add members permission for musicians in GROUP projects
  if (accountType === AccountTypes.MUSICIAN && isGroupProject) {
    permissions = [...permissions, 'read:members']
  }

  return permissions
}

type getActionsByViewProps = {
  userPermissions: string[]
  view: string
  excludedPages?: string[]
}

export const getActionsByView = ({
  userPermissions,
  view,
  excludedPages = []
}: getActionsByViewProps): ViewActionsPermissions => {
  if (excludedPages.includes(view)) {
    return { read: [] }
  }

  return userPermissions
    .map((permission) => permission.split(':'))
    .filter((permissionArr) => permissionArr[PermissionLevels.VIEW] === view)
    .reduce((actionsFormatted, action) => {
      const actionName =
        UserActions[action[PermissionLevels.ACTION] as UserActions]
      const actionValue = action[PermissionLevels.SPECIFIC] ?? 'all'

      return {
        ...actionsFormatted,
        [actionName]: [...(actionsFormatted[actionName] ?? []), actionValue]
      }
    }, {} as ViewActionsPermissions)
}

interface GetOnlyAvailableItemsProps {
  userPermissions: string[]
  items: RouteConfig[]
  excludedPages?: string[]
}

export const getOnlyAvailableItems = ({
  userPermissions,
  items,
  excludedPages = []
}: GetOnlyAvailableItemsProps): RouteConfig[] =>
  items.filter((item) => {
    const actionsForThisItem = getActionsByView({
      userPermissions,
      view: item.page,
      excludedPages
    })

    const haveReadPermission = actionsForThisItem.read !== undefined

    return haveReadPermission
  })

export const getMusicianExperience = (yearsOfExperience: number) => {
  if (yearsOfExperience < 2) {
    return "Graduate (up to 2 years)"
  } else if (yearsOfExperience >= 2 && yearsOfExperience < 4) {
    return "Junior (2 years - 4 years)"
  } else if (yearsOfExperience >= 4 && yearsOfExperience < 8) {
    return "Senior (4 years - 8 years)"
  } else if (yearsOfExperience >= 8) {
    return "Lead or above (8+ years)"
  }

  return "Unknown"
}

export const isMusicProjectOwner = (user: UserProfile, currentMusicProject: number): boolean => {
  return user.music_project
    ?.find((project) => project.id === currentMusicProject)
    ?.owner.id === user.id as number
}

export const isGroupMusicProject = (user: UserProfile, currentMusicProject: number): boolean => {
  return user.music_project
    ?.find((project) => project.id === currentMusicProject)
    ?.project_type?.name === 'GROUP'
}