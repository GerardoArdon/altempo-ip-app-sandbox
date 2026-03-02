import { ProjectMember } from '@/types/musicProject.model'
import { create } from 'zustand'

interface MembersState {
  currentPage: number
  setPage: (page: number) => void
  members: ProjectMember[]
  setMembers: (members: ProjectMember[]) => void
  count: number
  setCount: (count: number) => void
  lastFetched: number | null
  setLastFetched: (timestamp: number | null) => void
}

export const useMembersStore = create<MembersState>((set) => ({
  currentPage: 1,
  members: [] as ProjectMember[],
  count: 0,
  lastFetched: null,
  setPage: (page) => set({ currentPage: page }),
  setMembers: (members: ProjectMember[]) => set({ members }),
  setCount: (count) => set({ count }),
  setLastFetched: (timestamp: number | null) => set({ lastFetched: timestamp }),
}))
