import { api } from './apiService'
import { VideoDraft, CreateVideoDraftPayload, PublishedVideo } from '@/types/videoDraft.model'

/**
 * Fetch all video drafts (pending, approved, rejected) for a music project
 */
export const fetchVideoDrafts = async (projectId: number): Promise<VideoDraft[]> => {
  try {
    const response = await api.get<VideoDraft[]>(`/musician/projects/${projectId}/drafts/`)
    
    if (response.status === 200 && response.data) {
      return response.data
    }
    
    throw new Error('Failed to fetch video drafts')
  } catch (error) {
    console.error('Error fetching video drafts:', error)
    throw error
  }
}

/**
 * Submit a new video proposal (creates a draft)
 */
export const submitVideoDraft = async (
  projectId: number,
  payload: CreateVideoDraftPayload
): Promise<VideoDraft> => {
  try {
    const response = await api.post<VideoDraft>(
      `/musician/projects/${projectId}/videos/`,
      payload
    )
    
    if ((response.status === 200 || response.status === 201) && response.data) {
      return response.data
    }
    
    throw new Error('Failed to submit video draft')
  } catch (error) {
    console.error('Error submitting video draft:', error)
    throw error
  }
}

/**
 * Fetch published videos for a music project
 * (These are approved drafts that are now public)
 */
export const fetchPublishedVideos = async (projectId: number): Promise<PublishedVideo[]> => {
  try {
    const response = await api.get<PublishedVideo[]>(`/musician/projects/${projectId}/videos/`)
    
    if (response.status === 200 && response.data) {
      return response.data
    }
    
    throw new Error('Failed to fetch published videos')
  } catch (error) {
    console.error('Error fetching published videos:', error)
    throw error
  }
}

/**
 * Delete a video draft
 */
export const deleteVideoDraft = async (projectId: number, draftId: number): Promise<void> => {
  try {
    const response = await api.delete(`/api/musician/projects/${projectId}/drafts/${draftId}/`)

    if (response.status === 200 || response.status === 204) {
      return
    }
    
    throw new Error('Failed to delete video draft')
  } catch (error) {
    console.error('Error deleting video draft:', error)
    throw error
  }
}

/**
 * Delete a published video
 */
export const deletePublishedVideo = async (projectId: number, videoId: number): Promise<void> => {
  try {
    const response = await api.delete(`/api/musician/projects/${projectId}/videos/${videoId}/`)

    if (response.status === 200 || response.status === 204) {
      return
    }
    
    throw new Error('Failed to delete published video')
  } catch (error) {
    console.error('Error deleting published video:', error)
    throw error
  }
}
