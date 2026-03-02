import React, { useState, useEffect, useRef } from 'react'
import { useTranslation } from 'react-i18next'
import Single from './Single'
import { useModal } from '@/components/hooks/useModal'
import AddSingleModal from './AddSingleModal'
import { useDiscographyStore } from '../store/useDiscographyStore'
import { useAuthStore } from '@/store/authStore'
import { Single as SingleType, Album } from '@/types/discography.model'
import AddButton from '@/components/Buttons/AddButton'

interface SinglesProps {
  singles: SingleType[]
  albums: Album[]
}

const Singles: React.FC<SinglesProps> = ({ singles, albums }) => {
  const { t } = useTranslation('common')
  const { isOpen, openModal, closeModal } = useModal()
  const { addSingle, deleteSingle, updateSingle, deletingSingleId, loading } = useDiscographyStore()
  const musicProjectId = useAuthStore((state) => state.musicProjectId)
  const [singleToEdit, setSingleToEdit] = useState<SingleType | null>(null)
  const saveStartedRef = useRef(false)

  // Close modal when single is successfully added/updated (loading becomes false after starting)
  useEffect(() => {
    if (saveStartedRef.current && !loading && isOpen) {
      // Small delay to ensure user sees the success state
      const timer = setTimeout(() => {
        closeModal()
        setSingleToEdit(null)
        saveStartedRef.current = false // Reset the flag
      }, 500)
      return () => clearTimeout(timer)
    }
  }, [loading, isOpen, closeModal])

  const handleSave = (title: string, url: string, albumId: number | null) => {
    if (!musicProjectId) return

    saveStartedRef.current = true // Set flag when save starts

    if (singleToEdit) {
      updateSingle(musicProjectId, singleToEdit.id, {
        title,
        url_link: url,
        album: albumId ? { id: albumId } : undefined
      })
    } else {
      addSingle(musicProjectId, {
        title,
        url_link: url,
        album: albumId ? { id: albumId } : undefined
      })
    }
  }

  const handleEdit = (single: SingleType) => {
    setSingleToEdit(single)
    openModal()
  }

  return (
    <div>
      <h4 className="text-lg mb-2">{t('profile.editProfile.projectSection.musicCatalogue.singles.title')}</h4>
      <div className="border-1 border-gray-200 rounded-xl mb-2">
        {singles.map((single, index) => (
          <Single
            albumTitle={single.album?.title ? single.album.title : t('profile.editProfile.projectSection.musicCatalogue.singles.unknownAlbum')}
            key={single.id}
            singleId={single.id}
            singleTitle={single.title}
            isBottom={index === singles.length - 1}
            isDeleting={deletingSingleId === single.id}
            onDeleteSingle={() => deleteSingle(musicProjectId!, single.id)}
            onEditSingle={() => handleEdit(single)}
          />
        ))}
      </div>
      <AddButton children={t('profile.editProfile.projectSection.musicCatalogue.singles.add')} onClick={openModal} showInfo={false} />

      <AddSingleModal
        isOpen={isOpen}
        onClose={() => {
          setSingleToEdit(null)
          closeModal()
        }}
        onSave={handleSave}
        albums={albums}
        singleToEdit={singleToEdit}
      />
    </div>
  )
}

export default Singles