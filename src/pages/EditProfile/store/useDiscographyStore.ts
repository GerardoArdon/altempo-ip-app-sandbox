import { create } from 'zustand'
import { api } from '@/services/apiService'
import { Album, Single, Video } from '@/types/discography.model'

interface DiscographyState {
  albums: Album[]
  singles: Single[]
  videos: Video[]
  loading: boolean
  deletingAlbumId: number | null
  deletingSingleId: number | null
  error: string | null
  fetchedProjects: Set<number> // Track which projects we've fetched data for
  fetchAlbums: (musicProjectId: number) => Promise<void>
  fetchSingles: (musicProjectId: number) => Promise<void>
  fetchVideos: (musicProjectId: number) => Promise<void>
  addAlbum: (
    musicProjectId: number,
    albumData: Omit<Album, 'id' | 'music_project'> & { cover_image: string | null }
  ) => Promise<void>
  addSingle: (
    musicProjectId: number,
    singleData: Omit<Single, 'id' | 'music_project'>
  ) => Promise<void>
  deleteAlbum: (musicProjectId: number, albumId: number) => Promise<void>
  deleteSingle: (musicProjectId: number, singleId: number) => Promise<void>
  updateSingle: (
    musicProjectId: number,
    singleId: number,
    singleData: Partial<Omit<Single, 'id' | 'music_project'>>
  ) => Promise<void>
  hasFetchedProject: (musicProjectId: number) => boolean
  clearProjectData: (musicProjectId: number) => void
}

export const useDiscographyStore = create<DiscographyState>((set, get) => ({
  albums: [],
  singles: [],
  videos: [],
  loading: false,
  deletingAlbumId: null,
  deletingSingleId: null,
  error: null,
  fetchedProjects: new Set<number>(),
  
  hasFetchedProject: (musicProjectId: number) => {
    return get().fetchedProjects.has(musicProjectId)
  },
  
  clearProjectData: (musicProjectId: number) => {
    const fetchedProjects = new Set(get().fetchedProjects)
    fetchedProjects.delete(musicProjectId)
    set({ fetchedProjects, albums: [], singles: [], videos: [] })
  },
  
  fetchAlbums: async (musicProjectId) => {
    set({ loading: true, error: null })
    try {
      const response = await api.get<{ results: Album[] }>(`/musician/projects/${musicProjectId}/albums/`)
      if (response.status === 200) {
        const fetchedProjects = new Set(get().fetchedProjects)
        fetchedProjects.add(musicProjectId)
        set({ albums: response.data.results, loading: false, fetchedProjects })
      } else {
        throw new Error(response.message || 'Failed to fetch albums')
      }
    } catch (error: any) {
      set({ error: error.message, loading: false })
    }
  },
  fetchSingles: async (musicProjectId) => {
    set({ loading: true, error: null })
    try {
      const response = await api.get<{ results: Single[] }>(`/musician/projects/${musicProjectId}/singles/`)
      if (response.status === 200) {
        const fetchedProjects = new Set(get().fetchedProjects)
        fetchedProjects.add(musicProjectId)
        set({ singles: response.data.results, loading: false, fetchedProjects })
      } else {
        throw new Error(response.message || 'Failed to fetch singles')
      }
    } catch (error: any) {
      set({ error: error.message, loading: false })
    }
  },
  fetchVideos: async (musicProjectId) => {
    set({ loading: true, error: null })
    try {
      const response = await api.get<Video[]>(`/musician/projects/${musicProjectId}/videos/`)
      if (response.status === 200) {
        const fetchedProjects = new Set(get().fetchedProjects)
        fetchedProjects.add(musicProjectId)
        // API returns array directly, not wrapped in results
        set({ videos: response.data, loading: false, fetchedProjects })
      } else {
        throw new Error(response.message || 'Failed to fetch videos')
      }
    } catch (error: any) {
      set({ error: error.message, loading: false })
    }
  },
  addAlbum: async (musicProjectId, albumData) => {
    set({ loading: true, error: null })

    try {
      const formData = new FormData()
      formData.append('title', albumData.title)
      formData.append('url_link', albumData.url_link)
      formData.append('type', albumData.type)
      if (albumData.cover_image) {
        formData.append('cover_image', albumData.cover_image)
      }

      

      const response = await api.postFormData(
        `/musician/projects/${musicProjectId}/albums/`,
        formData
      )
      if (response.status === 201) {
        get().fetchAlbums(musicProjectId)
      } else {
        throw new Error(response.message || 'Failed to add album')
      }
    } catch (error: any) {
      set({ error: error.message, loading: false })
    }
  },
  addSingle: async (musicProjectId, singleData) => {
    set({ loading: true, error: null })
    try {
      const response = await api.post(
        `/musician/projects/${musicProjectId}/singles/`,
        singleData.album ? {
          title: singleData.title,
          url_link: singleData.url_link,
          album_id: singleData.album ? singleData.album.id : null
        } : {
          title: singleData.title,
          url_link: singleData.url_link,
        }
      )
      if (response.status === 201) {
        get().fetchSingles(musicProjectId)
      } else {
        throw new Error(response.message || 'Failed to add single')
      }
    } catch (error: any) {
      set({ error: error.message, loading: false })
    }
  },
  deleteAlbum: async (musicProjectId, albumId) => {
    set({ deletingAlbumId: albumId })
    try {
      const response = await api.delete(
        `/api/musician/projects/${musicProjectId}/albums/${albumId}/`
      )
      if (response.status === 204) {
        get().fetchAlbums(musicProjectId)
      } else {
        throw new Error(response.message || 'Failed to delete album')
      }
    } catch (error: any) {
      set({ error: error.message })
    } finally {
      set({ deletingAlbumId: null })
    }
  },
  deleteSingle: async (musicProjectId, singleId) => {
    set({ deletingSingleId: singleId })
    try {
      const response = await api.delete(
        `/api/musician/projects/${musicProjectId}/singles/${singleId}/`
      )
      if (response.status === 204) {
        get().fetchSingles(musicProjectId)
      } else {
        throw new Error(response.message || 'Failed to delete single')
      }
    } catch (error: any) {
      set({ error: error.message })
    } finally {
      set({ deletingSingleId: null })
    }
  },
  updateSingle: async (musicProjectId, singleId, singleData) => {
    set({ loading: true, error: null })
    try {
      const response = await api.patch(
        `/api/musician/projects/${musicProjectId}/singles/${singleId}/`,
        {
          title: singleData.title,
          url_link: singleData.url_link,
          album_id: singleData.album ? singleData.album.id : null
        }
      )
      if (response.status === 200) {
        get().fetchSingles(musicProjectId)
      } else {
        throw new Error(response.message || 'Failed to update single')
      }
    } catch (error: any) {
      set({ error: error.message, loading: false })
    }
  }
}))
