import { useCallback } from 'react'
import { api } from '@/services/apiService'
import {
    UploadUserProfileAlbum,
    UploadUserProfileSingle,
    UploadUserProfileEp
  } from '@/pages/CompleteProfile/types'
  import { isSuccessStatusCode } from '@/utils/apiUtils'


const getFirstErrorMessage = (
    errors: Record<string, string[] | string>
  ): string => {
    const firstKey = Object.keys(errors)[0]
    const messages = errors[firstKey]

    if (Array.isArray(messages)) {
      return messages[0]
    }

    return typeof messages === 'string' ? messages : 'An unknown error occurred'
  }

export function useUploadProfileData(projectId: string) {

    const uploadAlbum = useCallback(async (data: UploadUserProfileAlbum) => {
        try {
            const formData = new FormData()
            formData.append('title', data.title)
            formData.append('cover_image', data.cover_image)
            formData.append('url_link', data.url_link)
            formData.append('type', data.type)

            const response = await api.postFormData(`/musician/projects/${projectId}/albums/`, formData)

            if (isSuccessStatusCode(response?.status)) {
                return true
            } else {
                const errorMessage = getFirstErrorMessage(response.data as Record<string, string[] | string>)
                console.error('Upload album error:', errorMessage)
                return false
            }
        } catch (err: any) {
            const errorData = err.response?.data
            const errorMessage = getFirstErrorMessage(errorData as Record<string, string[] | string>)
            console.error('Upload album error (exception):', errorMessage)
            return false
        }
    }, [projectId])

    const uploadSingle = useCallback(async (data: UploadUserProfileSingle) => {
        try {
            const formData = new FormData()
            for (const record of data.records) {
                formData.append('title', record.title)
                formData.append('url_link', record.url_link)
            }
            
            const response = await api.postFormData(`/musician/projects/${projectId}/singles/`, formData)

            if (isSuccessStatusCode(response?.status)) {
                return true
            } else {
                const errorMessage = getFirstErrorMessage(response.data as Record<string, string[] | string>)
                console.error('Upload single error:', errorMessage)
                return false
            }
        } catch (err: any) {
            const errorData = err.response?.data
            const errorMessage = getFirstErrorMessage(errorData as Record<string, string[] | string>)
            console.error('Upload single error (exception):', errorMessage)
            return false
        }
    }, [projectId])

    const uploadEp = useCallback(async (data: UploadUserProfileEp) => {
        try {
            const formData = new FormData()
            for (const record of data.records) {
                formData.append('title', record.title)
                formData.append('url_link', record.url_link)
            }
            
            const response = await api.postFormData(`/musician/projects/${projectId}/ep/`, formData)

            if (isSuccessStatusCode(response?.status)) {
                return true
            } else {
                const errorMessage = getFirstErrorMessage(response.data as Record<string, string[] | string>)
                console.error('Upload EP error:', errorMessage)
                return false
            }
        } catch (err: any) {
            const errorData = err.response?.data
            const errorMessage = getFirstErrorMessage(errorData as Record<string, string[] | string>)
            console.error('Upload EP error (exception):', errorMessage)
            return false
        }
    }, [projectId])

    return {
        uploadAlbum,
        uploadSingle,
        uploadEp
    }
}