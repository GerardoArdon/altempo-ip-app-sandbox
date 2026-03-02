import { api } from '@/services/apiService'
import { SelectOption } from '@/types'
import { InstrumentRef, ProjectInstrument, InstrumentSet } from '@/types/musicProject.model'
import { create } from 'zustand'

interface ServiceState {
  currentPage: number
  setPage: (page: number) => void
  currentSetPages: Record<number, number>[] // key is setId, value is current page for that set
  setSetPage: (setId: number, page: number) => void
  instruments: ProjectInstrument[]
  setInstruments: (instruments: ProjectInstrument[]) => void
  count: number
  setCount: (count: number) => void
  lastFetched: number | null
  setLastFetched: (timestamp: number | null) => void
  instrumentTypeList: SelectOption[]
  fetchInstrumentTypeList: () => Promise<void>
  fetchInstruments: (musicProjectId: number) => Promise<void>
  instrumentSets: InstrumentSet[]
  setInstrumentSets: (instrumentSets: InstrumentSet[]) => void
  fetchInstrumentSets: (musicProjectId: number) => Promise<void>
  filterType: number | null
  setFilterType: (type: number | null) => void
}


export const useInstrumentsStore = create<ServiceState>((set) => ({
  currentPage: 1,
  instruments: [] as ProjectInstrument[],
  count: 0,
  lastFetched: null,
  instrumentTypeList: [] as SelectOption[],
  instrumentSets: [] as InstrumentSet[],
  currentSetPages: [] as Record<number, number>[],
  filterType: null,
  setPage: (page) => set({ currentPage: page }),
  setSetPage: (setId, page) => set((prev) => ({
    currentSetPages: [
      ...prev.currentSetPages.map(
        record => record[0] === setId ? { [setId]: page } : record
      )
    ]
  })),
  setInstruments: (instruments: ProjectInstrument[]) => set({ instruments }),
  setCount: (count) => set({ count }),
  setLastFetched: (timestamp: number | null) => set({ lastFetched: timestamp }),
  setFilterType: (type: number | null) => set({ filterType: type }),
  fetchInstrumentTypeList: async () => {
    const response = await api.get<InstrumentRef[]>('/instruments/');

    // Map instruments to SelectOption format with group by type_display
    // Also store the full instrument data for filtering by category
    set({ 
      instrumentTypeList: response.data.map((instrument) => ({ 
        label: instrument.description,
        value: instrument.id,
        group: instrument.type_display,
        // Store additional data in a custom field for filtering
        metadata: {
          type: instrument.type,
          category: instrument.category,
          type_display: instrument.type_display,
          category_display: instrument.category_display
        }
      })) 
    });
  },
  fetchInstruments: async (musicProjectId: number) => {
    const state = useInstrumentsStore.getState();
    const { currentPage, filterType } = state;
    
    try {
      const typeParam = filterType ? `&type=${filterType}` : '';
      const response = await api.get<{ count: number; results: ProjectInstrument[] }>(
        `/musician/projects/${musicProjectId}/instruments?page=${currentPage}${typeParam}`
      );
      
      set({
        instruments: response.data.results,
        count: response.data.count,
        lastFetched: Date.now()
      });
    } catch (error) {
      console.error('Error fetching instruments:', error);
      throw error;
    }
  },
  fetchInstrumentSets: async (musicProjectId: number) => {
    try {
      const response = await api.get<InstrumentSet[]>(`/musician/projects/${musicProjectId}/instrument-sets/`);
      set({ instrumentSets: response.data || [] });
    } catch (error) {
      console.error('Error fetching instrument sets:', error);
      throw error;
    }
  },
  setInstrumentSets: (instrumentSets) => {
    set({ instrumentSets });
  }
}))
