import React, { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Spinner } from '@/components'
import SpotifyAlbumModal from '@/components/Modals/SpotifyAlbumModal'

interface AlbumProps {
    albumId: number
    albumTitle: string
    albumUrl: string
    isBottom: boolean
    isDeleting: boolean
    onDeleteAlbum: () => void
}

const Album: React.FC<AlbumProps> = ({ albumTitle, albumUrl, isBottom, isDeleting, onDeleteAlbum }) => {
    const { t } = useTranslation('common')
    const [isModalOpen, setIsModalOpen] = useState(false)

    return (
        <>
            <div className="p-2 flex flex-row justify-between items-center" style={{ borderBottom: isBottom ? "0px solid #e5e7eb " : "1px solid #e5e7eb " }}>
                <button 
                    onClick={() => setIsModalOpen(true)}
                    className="text-left hover:text-violet-600 transition-colors flex-1"
                >
                    <p className="hover:underline">{albumTitle}</p>
                </button>
                <button 
                    className="text-red-500 disabled:opacity-50 flex items-center gap-2 ml-4" 
                    onClick={onDeleteAlbum}
                    disabled={isDeleting}
                >
                    {isDeleting ? (
                        <>
                            <Spinner size="sm" />
                            {t('profile.editProfile.projectSection.musicCatalogue.albums.deleting')}
                        </>
                    ) : (
                        t('profile.editProfile.projectSection.musicCatalogue.albums.delete')
                    )}
                </button>
            </div>

            <SpotifyAlbumModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                albumUrl={albumUrl}
                albumTitle={albumTitle}
            />
        </>
    )
}

export default Album