import { Album } from '@/types/discography.model'
import { Spinner } from '@/components'
import { useState } from 'react'
import SpotifyAlbumModal from '@/components/Modals/SpotifyAlbumModal'
import { useTranslation } from 'react-i18next'

interface EPsProps {
    eps: Album[]
    isLoading?: boolean
}

const EPs: React.FC<EPsProps> = ({ eps, isLoading = false }) => {
    const { t } = useTranslation('common')
    const [selectedEP, setSelectedEP] = useState<{ url: string; title: string } | null>(null)

    const handleEPClick = (epUrl: string, epTitle: string) => {
        if (epUrl) {
            setSelectedEP({ url: epUrl, title: epTitle })
        }
    }

    return (
        <div className="flex flex-col border border-gray-300 p-4 rounded-xl">
            <h2 className="text-lg font-semibold mb-2">{t('profile.discography.eps.title')}</h2>
            <div className="flex flex-col gap-4">
                {isLoading ? (
                    <div className="flex items-center justify-center py-8 text-center">
                        <div className="space-y-3">
                            <Spinner size="md" />
                            <p className="text-gray-500 text-sm">
                                {t('profile.discography.eps.loading')}
                            </p>
                        </div>
                    </div>
                ) : eps?.length > 0 ? (
                    <div className="flex flex-col gap-4 max-h-[256px] overflow-y-auto">
                        {eps.slice(0, 6).map((ep) => (
                            <div
                                key={ep.id}
                                className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors min-w-0"
                                onClick={() => handleEPClick(ep.url_link, ep.title)}
                            >
                                {ep.cover_image ? (
                                    <img
                                        src={ep.cover_image}
                                        alt={ep.title}
                                        className="w-12 h-12 rounded-md object-cover flex-shrink-0"
                                    />
                                ) : (
                                    <div className="w-12 h-12 bg-gray-200 rounded-md flex items-center justify-center flex-shrink-0">
                                        <span className="text-gray-400 text-lg">🎵</span>
                                    </div>
                                )}
                                <div className="flex-1 min-w-0">
                                    <h3 className="font-medium text-gray-900 truncate">{ep.title}</h3>
                                    <p className="text-sm text-gray-500">{t('profile.discography.eps.label')}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="flex items-center justify-center py-8 text-center">
                        <div>
                            <span className="text-3xl text-gray-300 mb-2 block">📀</span>
                            <p className="text-gray-400 text-sm">
                                {t('profile.discography.eps.empty')}
                            </p>
                        </div>
                    </div>
                )}
            </div>

            <SpotifyAlbumModal
                isOpen={!!selectedEP}
                onClose={() => setSelectedEP(null)}
                albumUrl={selectedEP?.url || ''}
                albumTitle={selectedEP?.title}
            />
        </div>
    )
}

export default EPs
