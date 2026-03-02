import { MusicGenreTag } from '@/types/musicProject.model'
import React, { useState } from 'react'
import { useTranslation } from 'react-i18next'
import MusicTag from './MusicTag'
import { useAuthStore } from '@/store/authStore'
import { UserProfile } from '@/types'
import { api } from '@/services/apiService'
import AddButton from '@/components/Buttons/AddButton'
import { useModal } from '@/components/hooks/useModal'
import AddGenreModal from './AddGenreModal'
import { MUSICAL_GENRES } from '@/utils/musicalGenres'
import { capitalize } from '@/utils/textUtils'

interface MusicalGenresSectionProps {
    values: {
        music_genres: MusicGenreTag[]
    }
    onChange: (field: string, value: any) => void
}

const MusicalGenresSection: React.FC<MusicalGenresSectionProps> = ({ values, onChange }) => {
    const { t } = useTranslation('common')
    const { user, setUser } = useAuthStore()
    const musicProjectId = useAuthStore((state) => state.musicProjectId)
    const [isUpdating, setIsUpdating] = useState(false)
    const [isAddingGenre, setIsAddingGenre] = useState(false)
    const { isOpen, openModal, closeModal } = useModal()

    const handleAddGenre = (genreId: number) => {
        if (!musicProjectId || isAddingGenre) return
        setIsAddingGenre(true)

        const existingGenreIds = values.music_genres.map((g) => g.id)
        const newGenreIds = [...existingGenreIds, genreId]

        api.patch(`/api/musician/projects/${musicProjectId}/`, {
            music_genre_tags: newGenreIds
        }).then(() => {
            const newGenre = MUSICAL_GENRES.find((g) => g.id === genreId)
            if (newGenre) {
                const updatedGenres = [...values.music_genres, { id: newGenre.id, name: newGenre.name }]
                onChange('music_genres', updatedGenres)

                const newUser = {
                    ...user,
                    music_project: user!.music_project!.map((mp) =>
                        mp.id === musicProjectId
                            ? { ...mp, music_genre_tags: updatedGenres }
                            : mp
                    )
                } as UserProfile
                setUser(newUser)
            }
            // Close modal on successful addition
            closeModal()
        }).finally(() => {
            setIsAddingGenre(false)
        })
    }

    const handleDeleteGenre = (genreId: number) => {
        if (!musicProjectId || isUpdating) return
        setIsUpdating(true)
        const individualProject = user?.music_project?.find(mp => mp.id === musicProjectId)
        const filteredGenres = individualProject?.music_genre_tags.filter((g) => g.id !== genreId) || []
        const newUser = { ...user, music_project: user!.music_project!.map(mp => mp.id === musicProjectId ? { ...mp, music_genre_tags: filteredGenres } : mp) } as UserProfile

        // call the fetch
        api.patch(`/api/musician/projects/${musicProjectId}/`, {
            music_genre_tags: filteredGenres.map((g) => g.id)
        }).then(() => {
            setUser(newUser)
            
            onChange(
                'music_genre_tags',
                values.music_genres.filter((g) => g.id !== genreId)
            )
        }).finally(() => {
            setIsUpdating(false)
        })
    }

    return (
        <div className="grid md:grid-cols-7 gap-6">
            <div className="col-span-3 p-4">
                <p className="text-sm mb-2 font-medium">{t('profile.editProfile.projectSection.musicalGenres.title')}</p>
                <p className="text-sm text-gray-500 mb-2">{t('profile.editProfile.projectSection.musicalGenres.description')}</p>
            </div>

            <div className="w-full col-span-4">
                <div className="flex flex-row md:grid-cols-2 gap-4 col-span-4 py-4 pr-4 items-center">
                    {values.music_genres.map((genre, index) => (
                        <MusicTag key={index} tagName={capitalize(genre.name)} onClickDelete={() => handleDeleteGenre(genre.id)} disabled={isUpdating} />
                    ))}
                </div>
                <AddButton onClick={openModal} children={t('profile.editProfile.projectSection.musicalGenres.addGenre')} showInfo={false} disabled={isAddingGenre} />
            </div>

            <AddGenreModal
                isOpen={isOpen}
                onClose={closeModal}
                onSave={handleAddGenre}
                existingGenres={values.music_genres}
                loading={isAddingGenre}
            />

        </div>
    )
}

export default MusicalGenresSection