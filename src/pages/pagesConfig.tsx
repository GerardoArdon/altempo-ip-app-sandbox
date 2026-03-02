import { lazy } from 'react'

const componentsMap = new Map()

export type moduleToLoadTypes =
  | 'availability'
  | 'budgets'
  | 'calendar'
  | 'contracts'
  | 'edit-service'
  | 'instruments'
  | 'logout'
  | 'members'
  | 'membership'
  | 'not-authorized'
  | 'not-found'
  | 'profile'
  | 'referrals'
  | 'reset-password'
  | 'server-error'
  | 'services'
  | 'new-services'
  | 'service-display'
  | 'signin'
  | 'signup'
  | 'signup-music'
  | 'student-waitlist'
  | 'support'
  | 'verify-email'
  | 'verify-email-check'
  | 'music'
  | 'signup-client'
  | 'signup-client-update'
  | 'complete-profile'
  | 'talent-hunter'
  | 'edit-profile'
  | 'order'
  | 'musics'
  | 'payment'
  | 'suscription'
  | 'events'
  | 'musician-profile-type'
  | 'musician-public-profile'
  | 'music-project-profiles'
  | 'welcome'
  | 'feedback'
const getPageComponent = (
  moduleToLoad: moduleToLoadTypes
): React.LazyExoticComponent<React.ComponentType<any>> => {
  if (componentsMap.has(moduleToLoad)) return componentsMap.get(moduleToLoad)

  const moduleMap: {
    [key: string]: () => Promise<{ default: React.ComponentType<any> }>
  } = {
    availability: () => import('./Availability'),
    budgets: () => import('./Budgets'),
    calendar: () => import('./Calendar'),
    contracts: () => import('./Contracts'),
    'edit-service': () => import('./Services/EditService'),
    instruments: () => import('./Instruments'),
    logout: () => import('./Logout'),
    members: () => import('./Members'),
    membership: () => import('./Membership'),
    'not-authorized': () => import('./NotAuthorized'),
    'not-found': () => import('./NotFound'),
    profile: () => import('./Profile'),
    referrals: () => import('./Referrals'),
    'reset-password': () => import('./ResetPassword'),
    'server-error': () => import('./ServerError'),
    services: () => import('./Services'),
    'new-services': () => import('./Services/NewServices'),
    'service-display': () => import('./ServiceDisplay'),
    signin: () => import('./Signin'),
    signup: () => import('./Signup'),
    'student-waitlist': () => import('./StudentWaitlist'),
    support: () => import('./Support'),
    'verify-email': () => import('./VerifyEmail'),
    'verify-email-check': () => import('./VerifyEmailCheck'),
    music: () => import('./Music'),
    'signup-client': () => import('./SignupClient'),
    'signup-client-update': () => import('./SignupClient/SignupClientUpdate'),
    'complete-profile': () => import('./CompleteProfile'),
    'signup-music': () => import('./SignupMusic'),
    'edit-profile': () => import('./EditProfile'),
    order: () => import('./Order'),
    musics: () => import('./Musics'),
    payment: () => import('./Payment'),
    suscription: () => import('./Suscriptions'),
    'talent-hunter': () => import('./TalentHunter'),
    events: () => import('./Events'),
    'musician-profile-type': () => import('./MusicianProfileType'),
    'musician-public-profile': () => import('./MusicianPublicProfile'),
    'music-project-profiles': () => import('./MusicProjectProfiles'),
    welcome: () => import('./Welcome'),
    feedback: () => import('./Feedback'), // <-- Agrega esta línea
  }

  const PageComponent = lazy(moduleMap[moduleToLoad] || moduleMap.notFound)
  componentsMap.set(moduleToLoad, PageComponent)

  return PageComponent
}

export default getPageComponent
