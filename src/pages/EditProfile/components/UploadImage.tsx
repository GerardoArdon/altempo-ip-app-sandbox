import React, { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useModal } from '@/components/hooks/useModal'
import { Modals } from '@/components'
import { FileUpload } from '@/components/Inputs/FileUpload/FileUpload'
import { api } from '@/services/apiService'
import { useAuthStore } from '@/store/authStore'
import toast from 'react-hot-toast'

interface UploadImageProps {
  type: 'profile' | 'cover'
  currentImageUrl?: string
  onImageUpdate?: (newImageUrl: string) => void
}

const UploadImage: React.FC<UploadImageProps> = ({
  type,
  currentImageUrl,
  onImageUpdate
}) => {
  const { t } = useTranslation('common')
  const { isOpen, openModal, closeModal } = useModal()
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [isUploading, setIsUploading] = useState(false)
  const [imageLoading, setImageLoading] = useState(true)
  const { musicProjectId } = useAuthStore()
  const { user, setUser } = useAuthStore()

  const handleFileSelect = (file: File | null) => {
    setSelectedFile(file)
  }

  const handleImageLoad = () => {
    setImageLoading(false)
  }

  const handleImageError = () => {
    setImageLoading(false)
  }

  const handleUpload = async () => {
    if (!selectedFile || !musicProjectId) {
      toast.error(t('profile.editProfile.modals.uploadImage.toast.noFileSelected'))
      return
    }

    setIsUploading(true)

    try {
      const formData = new FormData()
      const fieldName = type === 'profile' ? 'profile_image' : 'cover_image'
      formData.append(fieldName, selectedFile)

      const endpoint = type === 'profile'
        ? `/musician/projects/${musicProjectId}/profileimage/`
        : `/musician/projects/${musicProjectId}/coverimage/`

      const response = await api.patchFormData(endpoint, formData)

      if (response && response.status >= 200 && response.status < 300) {
        toast.success(type === 'profile' ? t('profile.editProfile.modals.uploadImage.toast.profileUpdated') : t('profile.editProfile.modals.uploadImage.toast.coverUpdated'))

        // Extract the new image URL from the API response
        const responseData = response.data as any
        let newImageUrl: string
        
        // Try different possible response structures
        if (type === 'profile') {
          newImageUrl = responseData?.profile_image || responseData?.image_url || responseData?.url
        } else {
          newImageUrl = responseData?.cover_image || responseData?.image_url || responseData?.url
        }
        
        // Fallback to object URL if no URL in response
        if (!newImageUrl) {
          newImageUrl = URL.createObjectURL(selectedFile)
        }
        
        // Update the callback for immediate UI update
        if (onImageUpdate) {
          onImageUpdate(newImageUrl)
        }

        // Update the MusicProject in authStore for persistent state
        if (user && user.music_project && musicProjectId) {
          const updatedMusicProjects = user.music_project.map(project => {
            if (project.id === musicProjectId) {
              return {
                ...project,
                [type === 'profile' ? 'profile_image' : 'cover_image']: newImageUrl
              }
            }
            return project
          })

          // Update the user object with the new music projects
          const updatedUser = {
            ...user,
            music_project: updatedMusicProjects
          }

          setUser(updatedUser)
          
        }

        closeModal()
        setSelectedFile(null)
      } else {
        throw new Error(t('profile.editProfile.modals.uploadImage.toast.serverError'))
      }
    } catch (err: any) {
      console.error('Error uploading image:', err)

      if (err.response?.data?.message) {
        toast.error(`Error: ${err.response.data.message}`)
      } else if (err.response?.status === 400) {
        toast.error(t('profile.editProfile.modals.uploadImage.toast.invalidFile'))
      } else if (err.response?.status === 413) {
        toast.error(t('profile.editProfile.modals.uploadImage.toast.fileTooLarge'))
      } else {
        toast.error(t('profile.editProfile.modals.uploadImage.toast.uploadError'))
      }
    } finally {
      setIsUploading(false)
    }
  }

  const handleModalClose = () => {
    closeModal()
    setSelectedFile(null)
  }

  return (
    <>
      <h2 className="text-gray-600">{type === 'profile' ? t('profile.editProfile.modals.uploadImage.profilePhoto') : t('profile.editProfile.modals.uploadImage.coverImage')}</h2>
      <div className="flex flex-row gap-2 items-center">
        <div className="rounded-xl relative">
          {imageLoading && currentImageUrl && (
            <div className="absolute inset-0 bg-gray-200 rounded-xl flex items-center justify-center">
              <div className="w-6 h-6 border-2 border-gray-400 border-t-transparent rounded-full animate-spin"></div>
            </div>
          )}
          {currentImageUrl ? (
            <img
              className="rounded-xl aspect-square max-w-[100px] object-cover"
              src={currentImageUrl}
              alt={type === 'profile' ? 'Profile Picture' : 'Cover Picture'}
              onLoad={handleImageLoad}
              onError={handleImageError}
            />
          ) : (
            <div className="rounded-xl aspect-square max-w-[100px] bg-gray-200 flex items-center justify-center">
              <svg 
                className="w-12 h-12 text-gray-400" 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                {type === 'profile' ? (
                  <path 
                    strokeLinecap="round" 
                    strokeLinejoin="round" 
                    strokeWidth={1.5} 
                    d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" 
                  />
                ) : (
                  <path 
                    strokeLinecap="round" 
                    strokeLinejoin="round" 
                    strokeWidth={1.5} 
                    d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" 
                  />
                )}
              </svg>
            </div>
          )}
        </div>
        <div className="flex flex-col ml-1">
          <button
            className="border mb-2 border-gray-400 rounded-full py-2 px-4 cursor-pointer hover:bg-gray-50 transition-colors disabled:opacity-50"
            onClick={openModal}
            disabled={isUploading}
          >
            {isUploading ? t('profile.editProfile.modals.uploadImage.uploading') : t('profile.editProfile.modals.uploadImage.updatePhoto')}
          </button>
          <p className="text-gray-400 text-sm">{t('profile.editProfile.modals.uploadImage.formatInfo')}</p>
        </div>
      </div>

      <Modals.InfoModal
        title={type === 'profile' ? t('profile.editProfile.modals.uploadImage.modalTitleProfile') : t('profile.editProfile.modals.uploadImage.modalTitleCover')}
        isOpen={isOpen}
        onClose={handleModalClose}
      >
        <div className="space-y-4">
          <p className="text-gray-600">
            {t('profile.editProfile.modals.uploadImage.selectDescription', { type: type === 'profile' ? t('profile.editProfile.modals.uploadImage.profile') : t('profile.editProfile.modals.uploadImage.cover') })}
          </p>

          <FileUpload
            onFileSelect={handleFileSelect}
            allowedExtensions={['.jpg', '.jpeg', '.png', '.webp']}
            maxSizeMB={5}
            label={type === 'profile' ? t('profile.editProfile.modals.uploadImage.selectProfile') : t('profile.editProfile.modals.uploadImage.selectCover')}
            disabled={isUploading}
          />

          {selectedFile && (
            <div className="bg-gray-50 p-4 rounded-lg border">
              <h4 className="font-medium text-sm mb-3">{t('profile.editProfile.modals.uploadImage.preview')}</h4>
              <div className="flex items-start gap-4">
                <img
                  src={URL.createObjectURL(selectedFile)}
                  alt="Preview"
                  className={`object-cover rounded-lg shadow-sm ${type === 'profile'
                      ? 'w-20 h-20'
                      : 'w-32 h-20'
                    }`}
                />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate">{selectedFile.name}</p>
                  <p className="text-xs text-gray-500 mt-1">
                    {(selectedFile.size / (1024 * 1024)).toFixed(2)} MB
                  </p>
                  <p className="text-xs text-gray-500">
                    {t('profile.editProfile.modals.uploadImage.type')} {selectedFile.type}
                  </p>
                </div>
              </div>
            </div>
          )}

          <div className="flex justify-end gap-3 pt-4 border-t">
            <button
              type="button"
              className="bg-gray-200 text-gray-700 rounded px-4 py-2 disabled:opacity-50 hover:bg-gray-300 transition-colors"
              onClick={handleModalClose}
              disabled={isUploading}
            >
              {t('profile.editProfile.modals.uploadImage.cancel')}
            </button>
            <button
              type="button"
              className="bg-teal-500 text-white rounded px-4 py-2 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 hover:bg-teal-600 transition-colors"
              onClick={handleUpload}
              disabled={!selectedFile || isUploading}
            >
              {isUploading ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  {t('profile.editProfile.modals.uploadImage.uploading')}
                </>
              ) : (
                t('profile.editProfile.modals.uploadImage.accept')
              )}
            </button>
          </div>
        </div>
      </Modals.InfoModal>
    </>
  )
}

export default UploadImage