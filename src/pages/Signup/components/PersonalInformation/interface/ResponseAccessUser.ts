import { MusicProjectInvitation } from '@/types/musicProject.model'
import { User } from './User'

export interface ResponseAccessUser {
  access: string
  refresh: string
  user: User
  pending_invitations?: MusicProjectInvitation[]
}