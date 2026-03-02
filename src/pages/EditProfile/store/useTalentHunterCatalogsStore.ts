import { create } from 'zustand'
import { api } from '@/services/apiService'

export interface CatalogOption {
  value?: string
  code?: string
  label: string
}

export interface IndustryLevel2 {
  value: string
  label: string
  subtypes: CatalogOption[]
}

export interface IndustryLevel1 {
  value: string
  label: string
  types: IndustryLevel2[]
}

export interface DepartmentType {
  id: number
  name: string
}

export interface TalentHunterCatalogs {
  org_size: CatalogOption[]
  departments: CatalogOption[]
  planning_horizon: CatalogOption[]
  investment_focus: CatalogOption[]
  budget_final_approver: CatalogOption[]
  location_type: CatalogOption[]
  dna_tags: CatalogOption[]
  hard_constraints: CatalogOption[]
  months: CatalogOption[]
  industries: IndustryLevel1[]
  genders: CatalogOption[]
  position_in_company: CatalogOption[]
  audience: {
    audience_type: CatalogOption[]
    age_range: CatalogOption[]
    context: CatalogOption[]
    traits: CatalogOption[]
  }
}

interface TalentHunterCatalogsState {
  catalogs: TalentHunterCatalogs | null
  departmentTypes: DepartmentType[]
  loading: boolean
  error: string | null
  hasFetched: boolean
  fetchCatalogs: () => Promise<void>
  fetchDepartmentTypes: () => Promise<void>
}

export const useTalentHunterCatalogsStore = create<TalentHunterCatalogsState>((set, get) => ({
  catalogs: null,
  departmentTypes: [],
  loading: false,
  error: null,
  hasFetched: false,

  fetchDepartmentTypes: async () => {
    if (get().departmentTypes.length > 0) return
    try {
      const response = await api.get<DepartmentType[]>('/catalogs/talent-hunter/departments/types/')
      set({ departmentTypes: response.data })
    } catch (error) {
      console.error('Error loading department types:', error)
    }
  },

  fetchCatalogs: async () => {
    // Avoid duplicate fetches
    if (get().hasFetched || get().loading) return

    set({ loading: true, error: null })
    try {
      const response = await api.get<TalentHunterCatalogs>('/catalogs/talent-hunter/')
      const catalogsData = { ...response.data }

      // If genders not included in consolidated catalog, fetch separately
      if (!catalogsData.genders || catalogsData.genders.length === 0) {
        try {
          const gendersResponse = await api.get<any[]>('/genders/')
          catalogsData.genders = gendersResponse.data.map(g => ({
            value: String(g.id),
            label: g.name,
            code: g.code
          }))
        } catch {
          catalogsData.genders = []
        }
      }

      // Ensure audience sub-catalogs exist
      if (!catalogsData.audience) {
        catalogsData.audience = {
          audience_type: [],
          age_range: [],
          context: [],
          traits: []
        }
      }

      // Ensure position_in_company exists
      if (!catalogsData.position_in_company) {
        catalogsData.position_in_company = []
      }

      set({ catalogs: catalogsData, hasFetched: true })
    } catch (error) {
      console.error('Error loading talent hunter catalogs:', error)
      set({ error: 'Error cargando catálogos' })
    } finally {
      set({ loading: false })
    }
  }
}))
