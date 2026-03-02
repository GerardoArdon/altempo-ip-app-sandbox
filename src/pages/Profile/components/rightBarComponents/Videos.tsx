import { VideoPlayer } from "@/components/MultimediaPlayers";
import { useState } from "react";
import InfoModal from '@/components/Modals/InfoModal/InfoModal';
import { useModal } from '@/components/hooks/useModal';
import { Video } from '@/types/discography.model';
import { Spinner } from '@/components';
import { useTranslation } from 'react-i18next';

interface VideoProps {
    videos: Video[];
    isLoading?: boolean;
}

const Videos: React.FC<VideoProps> = ({ videos, isLoading = false }) => {
    const { t } = useTranslation('common')
    const [activeVideo, setActiveVideo] = useState<string | null>(null);
    const { isOpen, openModal, closeModal } = useModal();

    const handleVisualize = (videoUrl: string) => {
        setActiveVideo(videoUrl);
        openModal();
    };

    return (
        <div className="flex flex-col border border-gray-300 p-4 rounded-xl">
            <h2 className="text-lg font-semibold mb-2">{t('profile.discography.videos.title')}</h2>
            <div className="flex flex-col gap-4">
                {isLoading ? (
                    <div className="flex items-center justify-center py-8 text-center">
                        <div className="space-y-3">
                            <Spinner size="md" />
                            <p className="text-gray-500 text-sm">
                                {t('profile.discography.videos.loading')}
                            </p>
                        </div>
                    </div>
                ) : videos?.length > 0 ? (
                    <div className="flex flex-col gap-4 max-h-[256px] overflow-y-auto">
                        {videos.slice(0, 6).map((video) => (
                            <button
                                key={video.id}
                                className="px-4 py-2 bg-violet-400 text-white rounded shadow hover:bg-violet-500 transition-colors font-semibold"
                                onClick={() => handleVisualize(video.video_url)}
                            >
                                <div className="flex flex-row justify-between items-center gap-4 text-sm text-left">
                                    {video.caption}
                                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24"
                                        fill="currentColor" viewBox="0 0 24 24"  className="shrink-0">
                                        <path d="M12 2C6.49 2 2 6.49 2 12s4.49 10 10 10 10-4.49 10-10S17.51 2 12 2m0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8"></path><path d="m9 16 7-4-7-4z"></path>
                                    </svg>
                                </div>
                            </button>
                        ))}
                    </div>
                ) : (
                    <div className="flex items-center justify-center py-8 text-center">
                        <div>
                            <span className="text-3xl text-gray-300 mb-2 block">🎬</span>
                            <p className="text-gray-400 text-sm">
                                {t('profile.discography.videos.empty')}
                            </p>
                        </div>
                    </div>
                )}
            </div>

            {activeVideo && (
                <InfoModal isOpen={isOpen} onClose={closeModal} title={t('profile.discography.videos.playing')}>
                    <VideoPlayer videoId={activeVideo} isActive={isOpen} onPlay={(vid) => setActiveVideo(vid)} />
                </InfoModal>
            )}

        </div>
    )
}
export default Videos;