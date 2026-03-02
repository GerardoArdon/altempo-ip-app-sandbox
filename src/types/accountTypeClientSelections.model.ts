import { AccountTypes } from '@/enums/accountTypes.enum'

export interface accountTypeClientSelecctions {
  accountType: AccountTypes
  musicianTypes: string[]
  musicianProfileTypes: string[]
  studentTypes: string[]
  talentHunterInterests: string[]
}
