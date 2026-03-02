import { OptimizedImage, Modals, Buttons, Inputs } from '@/components'
import React, { useState, useRef } from 'react'
import { useTranslation } from 'react-i18next'
import { api } from '@/services/apiService'
import { useAuthStore } from '@/store/authStore'
import toast from 'react-hot-toast'
import { GalleryItem } from '@/types/musicProject.model'
import { ImagePositionEditor } from '@/components/ImagePositionEditor'

interface GallerySectionProps {
    gallery: GalleryItem[]
}

const GallerySection: React.FC<GallerySectionProps> = ({ gallery }) => {
    const { t } = useTranslation('common')
    const [isUploading, setIsUploading] = useState(false)
    const [isModalOpen, setIsModalOpen] = useState(false)
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false)
    const [isDeleting, setIsDeleting] = useState(false)
    const [imageToDelete, setImageToDelete] = useState<GalleryItem | null>(null)
    const [selectedFile, setSelectedFile] = useState<File | null>(null)
    const [caption, setCaption] = useState('')
    const [previewUrl, setPreviewUrl] = useState<string | null>(null)
    const [thumbnailPosition, setThumbnailPosition] = useState<string>('50% 50%')
    const { musicProjectId, user, setUser } = useAuthStore()
    const fileInputRef = useRef<HTMLInputElement>(null)

    const MAX_GALLERY_IMAGES = 8

    const handleAddImageClick = () => {
        // Check if maximum images reached
        if (gallery && gallery.length >= MAX_GALLERY_IMAGES) {
            toast.error(t('profile.editProfile.projectSection.gallery.maxImagesReached', { max: MAX_GALLERY_IMAGES }))
            return
        }
        setIsModalOpen(true)
    }

    const handleFileSelect = () => {
        fileInputRef.current?.click()
    }

    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0]
        if (!file) return

        // Validate file type
        const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp']
        if (!allowedTypes.includes(file.type)) {
            toast.error(t('profile.editProfile.projectSection.gallery.toast.invalidFormat'))
            return
        }

        // Validate file size (5MB max)
        const maxSize = 5 * 1024 * 1024 // 5MB in bytes
        if (file.size > maxSize) {
            toast.error(t('profile.editProfile.projectSection.gallery.toast.fileTooLarge'))
            return
        }

        setSelectedFile(file)

        // Create preview URL
        const url = URL.createObjectURL(file)
        setPreviewUrl(url)
        setThumbnailPosition('50% 50%') // Reset position for new file
    }

    const handleUpload = async () => {
        if (!selectedFile || !musicProjectId) {
            toast.error(t('profile.editProfile.projectSection.gallery.toast.processError'))
            return
        }

        setIsUploading(true)

        try {
            const formData = new FormData()
            formData.append('image', selectedFile)
            if (caption.trim()) {
                formData.append('caption', caption.trim())
            }
            formData.append('thumbnail_position', thumbnailPosition)

            const response = await api.postFormData(`/musician/projects/${musicProjectId}/gallery/`, formData)

            if (response && response.status >= 200 && response.status < 300) {
                toast.success(t('profile.editProfile.projectSection.gallery.toast.uploadSuccess'))

                // Extract the new image URL from the API response
                const responseData = response.data as any
                const newImageUrl = responseData?.image || responseData?.image_url || responseData?.url || previewUrl

                // Update the MusicProject gallery in authStore for real-time updates
                if (user && user.music_project && musicProjectId) {
                    const updatedMusicProjects = user.music_project.map(project => {
                        if (project.id === musicProjectId) {
                            const currentGallery = project.gallery || []
                            const newGalleryItem: GalleryItem = {
                                id: responseData?.id || Date.now(), // Use API ID or temporary ID
                                image: newImageUrl,
                                caption: caption.trim() || null,
                                uploaded_at: responseData?.uploaded_at || new Date().toISOString(),
                                thumbnail_position: thumbnailPosition
                            }
                            return {
                                ...project,
                                gallery: [...currentGallery, newGalleryItem]
                            }
                        }
                        return project
                    })

                    const updatedUser = {
                        ...user,
                        music_project: updatedMusicProjects
                    }

                    setUser(updatedUser)

                }

                // Reset modal state
                setIsModalOpen(false)
                resetModalState()
            } else {
                throw new Error(t('profile.editProfile.projectSection.gallery.toast.serverError'))
            }
        } catch (err: any) {
            console.error('Error uploading gallery image:', err)

            if (err.response?.data?.message) {
                toast.error(`Error: ${err.response.data.message}`)
            } else if (err.response?.status === 400) {
                toast.error(t('profile.editProfile.projectSection.gallery.toast.invalidFile'))
            } else if (err.response?.status === 413) {
                toast.error(t('profile.editProfile.projectSection.gallery.toast.fileTooLarge'))
            } else {
                toast.error(t('profile.editProfile.projectSection.gallery.toast.uploadError'))
            }
        } finally {
            setIsUploading(false)
        }
    }

    const resetModalState = () => {
        setSelectedFile(null)
        setCaption('')
        setPreviewUrl(null)
        setThumbnailPosition('50% 50%')
        if (fileInputRef.current) {
            fileInputRef.current.value = ''
        }
    }

    const handleModalClose = () => {
        setIsModalOpen(false)
        resetModalState()
    }

    const handleDeleteClick = (item: GalleryItem) => {
        setImageToDelete(item)
        setIsDeleteModalOpen(true)
    }

    const handleDeleteConfirm = async () => {
        if (!imageToDelete || !musicProjectId) {
            toast.error(t('profile.editProfile.projectSection.gallery.toast.processError'))
            return
        }

        setIsDeleting(true)

        try {
            const response = await api.delete(`/api/musician/projects/${musicProjectId}/gallery/${imageToDelete.id}/`)

            if (response && response.status >= 200 && response.status < 300) {
                toast.success(t('profile.editProfile.projectSection.gallery.toast.deleteSuccess'))

                // Update the MusicProject gallery in authStore for real-time updates
                if (user && user.music_project && musicProjectId) {
                    const updatedMusicProjects = user.music_project.map(project => {
                        if (project.id === musicProjectId) {
                            const updatedGallery = (project.gallery || []).filter(
                                item => item.id !== imageToDelete.id
                            )
                            return {
                                ...project,
                                gallery: updatedGallery
                            }
                        }
                        return project
                    })

                    const updatedUser = {
                        ...user,
                        music_project: updatedMusicProjects
                    }

                    setUser(updatedUser)
                }

                // Close modal and reset
                setIsDeleteModalOpen(false)
                setImageToDelete(null)
            } else {
                throw new Error(t('profile.editProfile.projectSection.gallery.toast.serverError'))
            }
        } catch (err: any) {
            console.error('Error deleting gallery image:', err)

            if (err.response?.data?.message) {
                toast.error(`Error: ${err.response.data.message}`)
            } else if (err.response?.status === 404) {
                toast.error(t('profile.editProfile.projectSection.gallery.toast.imageNotFound'))
            } else if (err.response?.status === 403) {
                toast.error(t('profile.editProfile.projectSection.gallery.toast.noPermission'))
            } else {
                toast.error(t('profile.editProfile.projectSection.gallery.toast.deleteError'))
            }
        } finally {
            setIsDeleting(false)
        }
    }

    const handleDeleteCancel = () => {
        setIsDeleteModalOpen(false)
        setImageToDelete(null)
    }
    return (
        <>
            <div className="bg-white rounded-lg shadow-lg p-6">
                <div className="flex items-center justify-between mb-6">
                    <h3 className="text-xl font-semibold text-gray-800">{t('profile.editProfile.projectSection.gallery.title')}</h3>
                    <div className="flex items-center gap-3">
                        <span className="text-sm text-gray-500">
                            {gallery?.length || 0} {t('profile.editProfile.projectSection.gallery.of')} {MAX_GALLERY_IMAGES}
                        </span>
                        <button
                            className={`px-4 py-2 rounded-lg transition-colors flex gap-1 items-center ${
                                gallery && gallery.length >= MAX_GALLERY_IMAGES
                                    ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                                    : 'bg-violet-600 hover:bg-violet-700 text-white'
                            }`}
                            onClick={handleAddImageClick}
                            disabled={gallery && gallery.length >= MAX_GALLERY_IMAGES}
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16"
                                fill="currentColor" viewBox="0 0 24 24" >
                                <path d="M13 7h-2v4H7v2h4v4h2v-4h4v-2h-4z"></path><path d="M12 2C6.49 2 2 6.49 2 12s4.49 10 10 10 10-4.49 10-10S17.51 2 12 2m0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8"></path>
                            </svg>
                            {t('profile.editProfile.projectSection.gallery.addImage')}
                        </button>
                    </div>
                </div>

                {gallery && gallery.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
                        {gallery.map((item, index) => {
                            const itemSrc = item.image;
                            const itemCaption = item.caption;

                            return (
                                <div key={index} className="relative group">
                                    <OptimizedImage
                                        className="card-image rounded-md w-full h-32 object-cover"
                                        src={itemSrc}
                                        alt={`Gallery item ${index + 1}`}
                                        loading="lazy"
                                        blur
                                    />
                                    {/* Delete button */}
                                    <button
                                        onClick={() => handleDeleteClick(item)}
                                        className="absolute top-2 right-2 bg-red-500 hover:bg-red-600 text-white rounded-full w-7 h-7 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-lg"
                                        title="Eliminar imagen"
                                    >
                                        <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" fill="currentColor" viewBox="0 0 24 24">
                                            <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/>
                                        </svg>
                                    </button>
                                    {itemCaption && (
                                        <div className="absolute bottom-0 left-0 right-0 bg-black bg-opacity-50 text-white p-2 rounded-b-md">
                                            <p className="text-sm">{itemCaption}</p>
                                        </div>
                                    )}
                                </div>
                            )
                        })}
                    </div>
                ) : (
                    <div className="text-center py-8 text-gray-500">
                        <i className="fas fa-images text-4xl mb-4"></i>
                        <p>{t('profile.editProfile.projectSection.gallery.noImages')}</p>
                        <p className="text-sm">{t('profile.editProfile.projectSection.gallery.clickButton')}</p>
                    </div>
                )}
            </div>

            {/* Gallery Upload Modal */}
            <Modals.InfoModal
                title={t('profile.editProfile.projectSection.gallery.addModal.title')}
                isOpen={isModalOpen}
                onClose={handleModalClose}
                style="!max-w-[90%] md:!max-w-[700px]"
            >
                <div className="space-y-6 max-h-[75vh] overflow-y-auto pr-2">
                    {/* File Selection Area */}
                    <div className="space-y-4">
                        <label className="block text-sm font-medium text-gray-700">
                            {t('profile.editProfile.projectSection.gallery.addModal.selectImage')}
                        </label>

                        {!selectedFile ? (
                            <div
                                className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center cursor-pointer hover:border-blue-400 transition-colors"
                                onClick={handleFileSelect}
                            >
                                <i className="fas fa-cloud-upload-alt text-4xl text-gray-400 mb-4"></i>
                                <p className="text-gray-600 mb-2">{t('profile.editProfile.projectSection.gallery.addModal.dragDrop')}</p>
                                <p className="text-sm text-gray-400">{t('profile.editProfile.projectSection.gallery.addModal.formats')}</p>
                            </div>
                        ) : (
                            <div className="space-y-4">
                                {/* File Info */}
                                <div className="bg-gray-50 p-3 rounded-lg flex items-center justify-between">
                                    <div className="flex items-center gap-2">
                                        <i className="fas fa-file-image text-gray-400"></i>
                                        <div>
                                            <p className="text-sm text-gray-700 font-medium">{selectedFile.name}</p>
                                            <p className="text-xs text-gray-500">
                                                {(selectedFile.size / 1024 / 1024).toFixed(2)} MB
                                            </p>
                                        </div>
                                    </div>
                                    <button
                                        className="text-red-500 hover:text-red-600 transition-colors"
                                        onClick={() => {
                                            setSelectedFile(null)
                                            setPreviewUrl(null)
                                            setThumbnailPosition('50% 50%')
                                            if (fileInputRef.current) {
                                                fileInputRef.current.value = ''
                                            }
                                        }}
                                        title="Remover archivo"
                                    >
                                        <i className="fas fa-times"></i>
                                    </button>
                                </div>

                                {/* Image Position Editor */}
                                <div className="border-t pt-4">
                                    <ImagePositionEditor
                                        imageUrl={previewUrl!}
                                        aspectRatio="square"
                                        initialPosition={thumbnailPosition}
                                        onPositionChange={setThumbnailPosition}
                                    />
                                </div>
                            </div>
                        )}

                        {/* Hidden file input */}
                        <input
                            type="file"
                            ref={fileInputRef}
                            onChange={handleFileChange}
                            accept="image/*"
                            style={{ display: 'none' }}
                        />
                    </div>

                    {/* Caption Input */}
                    <div className="space-y-2">
                        <Inputs.Text
                            label={t('profile.editProfile.projectSection.gallery.addModal.descriptionLabel')}
                            name="caption"
                            value={caption}
                            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setCaption(e.target.value)}
                            placeholder={t('profile.editProfile.projectSection.gallery.addModal.descriptionPlaceholder')}
                            className="w-full"
                        />
                        <p className="text-xs text-gray-500">
                            {t('profile.editProfile.projectSection.gallery.addModal.descriptionHelp')}
                        </p>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex justify-end space-x-3 pt-4 border-t border-gray-200">
                        <Buttons.DefaultButton
                            className="!bg-gray-200 !text-gray-700 hover:!bg-gray-300"
                            onClick={handleModalClose}
                            disabled={isUploading}
                        >
                            {t('profile.editProfile.projectSection.gallery.addModal.cancel')}
                        </Buttons.DefaultButton>

                        <Buttons.DefaultButton
                            className={`${selectedFile && !isUploading
                                    ? '!bg-blue-600 hover:!bg-blue-700 !text-white'
                                    : '!bg-gray-400 !cursor-not-allowed !text-white'
                                }`}
                            onClick={handleUpload}
                            disabled={!selectedFile || isUploading}
                        >
                            {isUploading ? (
                                <>
                                    <i className="fas fa-spinner fa-spin mr-2"></i>
                                    {t('profile.editProfile.projectSection.gallery.addModal.uploading')}
                                </>
                            ) : (
                                <>
                                    <i className="fas fa-upload mr-2"></i>
                                    {t('profile.editProfile.projectSection.gallery.addModal.upload')}
                                </>
                            )}
                        </Buttons.DefaultButton>
                    </div>
                </div>
            </Modals.InfoModal>

            {/* Delete Confirmation Modal */}
            <Modals.InfoModal
                title={t('profile.editProfile.projectSection.gallery.deleteModal.title')}
                isOpen={isDeleteModalOpen}
                onClose={handleDeleteCancel}
                style="!max-w-[90%] md:!max-w-[500px]"
            >
                <div className="space-y-6">
                    <div className="text-center">
                        <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-red-100 mb-4">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                            </svg>
                        </div>
                        <h3 className="text-lg font-medium text-gray-900 mb-2">
                            {t('profile.editProfile.projectSection.gallery.deleteModal.warning')}
                        </h3>
                        <p className="text-sm text-gray-500">
                            {t('profile.editProfile.projectSection.gallery.deleteModal.message')}
                        </p>
                    </div>

                    {/* Preview of image to be deleted */}
                    {imageToDelete && (
                        <div className="flex justify-center">
                            <img
                                src={imageToDelete.image}
                                alt={t('profile.editProfile.projectSection.gallery.deleteModal.reviewImage')}
                                className="max-h-40 rounded-lg object-cover"
                            />
                        </div>
                    )}

                    {/* Action Buttons */}
                    <div className="flex justify-end space-x-3 pt-4 border-t border-gray-200">
                        <Buttons.DefaultButton
                            className="!bg-gray-200 !text-gray-700 hover:!bg-gray-300"
                            onClick={handleDeleteCancel}
                            disabled={isDeleting}
                        >
                            {t('profile.editProfile.projectSection.gallery.deleteModal.cancel')}
                        </Buttons.DefaultButton>

                        <Buttons.DefaultButton
                            className="!bg-red-600 hover:!bg-red-700 !text-white"
                            onClick={handleDeleteConfirm}
                            disabled={isDeleting}
                        >
                            {isDeleting ? (
                                <>
                                    <i className="fas fa-spinner fa-spin mr-2"></i>
                                    {t('profile.editProfile.projectSection.gallery.deleteModal.deleting')}
                                </>
                            ) : (
                                <>
                                    <i className="fas fa-trash mr-2"></i>
                                    {t('profile.editProfile.projectSection.gallery.deleteModal.delete')}
                                </>
                            )}
                        </Buttons.DefaultButton>
                    </div>
                </div>
            </Modals.InfoModal>
        </>
    )
}

export default GallerySection