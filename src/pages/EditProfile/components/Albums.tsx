import React, { useEffect, useRef } from 'react'
import { useTranslation } from 'react-i18next'
import { useModal } from '@/components/hooks/useModal'
import AddAlbumModal from './AddAlbumModal'
import { useDiscographyStore } from '../store/useDiscographyStore'
import { useAuthStore } from '@/store/authStore'
import { Album as AlbumType } from '@/types/discography.model'
import Album from './Album'
import AddButton from '@/components/Buttons/AddButton'

interface AlbumsProps {
  type: 'Album' | 'EP'
  albums: AlbumType[]
}

const Albums: React.FC<AlbumsProps> = ({ type, albums }) => {
  const { t } = useTranslation('common')
  const { isOpen, openModal, closeModal } = useModal()
  const { addAlbum, deleteAlbum, deletingAlbumId, loading } = useDiscographyStore()
  const musicProjectId = useAuthStore((state) => state.musicProjectId)
  const saveStartedRef = useRef(false)

  // Close modal when album is successfully added (loading becomes false after starting)
  useEffect(() => {
    if (saveStartedRef.current && !loading && isOpen) {
      // Small delay to ensure user sees the success state
      const timer = setTimeout(() => {
        closeModal()
        saveStartedRef.current = false // Reset the flag
      }, 500)
      return () => clearTimeout(timer)
    }
  }, [loading, isOpen, closeModal])

  const handleSave = (title: string, url: string, cover_image: string | null) => {
    if (!musicProjectId) return
    saveStartedRef.current = true // Set flag when save starts
    addAlbum(musicProjectId, {
      title,
      url_link: url,
      type: type === 'Album' ? 'ALBUM' : 'EP',
      cover_image: cover_image,
    })
  }

  return (
    <div>
      <h4 className="text-lg mb-2">
        {type === 'Album' 
          ? t('profile.editProfile.projectSection.musicCatalogue.albums.title')
          : t('profile.editProfile.projectSection.musicCatalogue.eps.title')
        }
      </h4>
      <div className="border border-gray-200 rounded-xl mb-2 py-2">

        {albums.length > 0 ? albums.map((album, index) => (
          <Album
            key={album.id}
            albumId={album.id}
            albumTitle={album.title}
            albumUrl={album.url_link}
            isBottom={index === albums.length - 1}
            isDeleting={deletingAlbumId === album.id}
            onDeleteAlbum={() => deleteAlbum(musicProjectId!, album.id)}
          />
        )) : (
          <p className="text-gray-500 px-2 py-3">
            {t('profile.editProfile.projectSection.musicCatalogue.albums.noEntries')}
          </p>
        )}
      </div>
      <AddButton
        children={type === 'Album'
          ? t('profile.editProfile.projectSection.musicCatalogue.albums.add')
          : t('profile.editProfile.projectSection.musicCatalogue.eps.add')
        }
        onClick={openModal}
        showInfo={false}
      />
      <AddAlbumModal
        isOpen={isOpen}
        onClose={closeModal}
        onSave={handleSave}
        type={type}
      />
    </div>
  )
}

export default Albums