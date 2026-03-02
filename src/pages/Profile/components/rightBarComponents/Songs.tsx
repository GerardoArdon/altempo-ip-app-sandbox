import { AudioPlayer } from '@/components/MultimediaPlayers'
import { Single } from '@/types/discography.model'
import { useState } from 'react'
import { Spinner } from '@/components'
import { useTranslation } from 'react-i18next'

interface SongsProps {
    songs: Single[]
    isLoading?: boolean
}

const Songs: React.FC<SongsProps> = ({ songs, isLoading = false }) => {
    const { t } = useTranslation('common')
    const [activeTrack, setActiveTrack] = useState<Single | null>(null);

    return (
        <div className="flex flex-col border border-gray-300 p-4 rounded-xl">
            <h2 className="text-lg font-semibold mb-2">{t('profile.discography.songs.title')}</h2>
            <div className="flex flex-col gap-4">
                {isLoading ? (
                    <div className="flex items-center justify-center py-8 text-center">
                        <div className="space-y-3">
                            <Spinner size="md" />
                            <p className="text-gray-500 text-sm">
                                {t('profile.discography.songs.loading')}
                            </p>
                        </div>
                    </div>
                ) : songs?.length > 0 ? (
                    <div className="flex flex-col gap-4 max-h-[580px] overflow-y-auto">
                        {songs.slice(0, 6).map((song) => (
                            <AudioPlayer
                                key={song.id}
                                trackUrl={song.url_link}
                                songTitle={song.title}
                                isActive={activeTrack?.url_link === song.url_link}
                                onPlay={() => setActiveTrack(song)}
                            />
                        ))}
                    </div>
                ) : (
                    <div className="flex items-center justify-center py-8 text-center">
                        <div>
                            <span className="text-3xl text-gray-300 mb-2 block">🎵</span>
                            <p className="text-gray-400 text-sm">
                                {t('profile.discography.songs.empty')}
                            </p>
                        </div>
                    </div>
                )}
            </div>
        </div>
    )
}

export default Songs;