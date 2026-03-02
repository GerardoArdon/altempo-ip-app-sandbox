import React, { useState, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { DefaultButton } from '@/components/Buttons'
import InfoModal from '@/components/Modals/InfoModal/InfoModal'
import { useModal } from '@/components/hooks/useModal'
import AddButton from '@/components/Buttons/AddButton'
import { useAuthStore } from '@/store/authStore'
import { VideoDraft, PublishedVideo } from '@/types/videoDraft.model'
import { 
  fetchVideoDrafts, 
  submitVideoDraft, 
  fetchPublishedVideos, 
  deleteVideoDraft,
  deletePublishedVideo 
} from '@/services/videoService'

interface MusicVideosProps {
  onUpdate?: () => void
}

const MusicVideos: React.FC<MusicVideosProps> = ({ onUpdate }) => {
  const { t } = useTranslation('common')
  const { isOpen, openModal, closeModal } = useModal()
  const { musicProjectId } = useAuthStore()
  
  const [caption, setCaption] = useState('')
  const [videoUrl, setVideoUrl] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [urlError, setUrlError] = useState<string | null>(null)
  
  // State for videos and drafts
  const [publishedVideos, setPublishedVideos] = useState<PublishedVideo[]>([])
  const [drafts, setDrafts] = useState<VideoDraft[]>([])

  // Fetch data on mount
  useEffect(() => {
    if (musicProjectId) {
      loadVideosAndDrafts()
    }
  }, [musicProjectId])

  const loadVideosAndDrafts = async () => {
    if (!musicProjectId) return
    
    setIsLoading(true)
    setError(null)
    
    try {
      const [videos, videoDrafts] = await Promise.all([
        fetchPublishedVideos(musicProjectId),
        fetchVideoDrafts(musicProjectId)
      ])
      
      setPublishedVideos(videos)
      setDrafts(videoDrafts)
    } catch (err) {
      console.error('Error loading videos:', err)
      setError(t('profile.editProfile.projectSection.musicCatalogue.videos.errors.loadVideos'))
    } finally {
      setIsLoading(false)
    }
  }

  const handleSubmitDraft = async () => {
    if (!caption || !videoUrl || !musicProjectId) return
    
    // Validate YouTube URL format
    if (!isValidYouTubeUrl(videoUrl)) {
      setUrlError(t('profile.editProfile.projectSection.musicCatalogue.videos.errors.invalidUrl'))
      return
    }
    
    setIsSubmitting(true)
    setError(null)
    setUrlError(null)
    
    try {
      await submitVideoDraft(musicProjectId, {
        video_url: videoUrl,
        caption: caption
      })
      
      // Reload data
      await loadVideosAndDrafts()
      
      // Clear form
      setCaption('')
      setVideoUrl('')
      setUrlError(null)
      closeModal()
      onUpdate?.()
    } catch (err) {
      console.error('Error submitting video draft:', err)
      setError(t('profile.editProfile.projectSection.musicCatalogue.videos.errors.submitDraft'))
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleDeleteDraft = async (draftId: number) => {
    if (!musicProjectId) return
    
    if (!confirm(t('profile.editProfile.projectSection.musicCatalogue.videos.confirmDelete.draft'))) return
    
    try {
      await deleteVideoDraft(musicProjectId, draftId)
      await loadVideosAndDrafts()
      onUpdate?.()
    } catch (err) {
      console.error('Error deleting draft:', err)
      setError(t('profile.editProfile.projectSection.musicCatalogue.videos.errors.deleteDraft'))
    }
  }

  const handleDeletePublishedVideo = async (videoId: number) => {
    if (!musicProjectId) return
    
    if (!confirm(t('profile.editProfile.projectSection.musicCatalogue.videos.confirmDelete.video'))) return
    
    try {
      await deletePublishedVideo(musicProjectId, videoId)
      await loadVideosAndDrafts()
      onUpdate?.()
    } catch (err) {
      console.error('Error deleting published video:', err)
      setError(t('profile.editProfile.projectSection.musicCatalogue.videos.errors.deleteVideo'))
    }
  }

  const getStatusBadge = (status: VideoDraft['status']) => {
    const styles = {
      INPROCESS: 'bg-yellow-100 text-yellow-800 border-yellow-300',
      APPROVED: 'bg-green-100 text-green-800 border-green-300',
      REJECTED: 'bg-red-100 text-red-800 border-red-300'
    }
    
    const labels = {
      INPROCESS: t('profile.editProfile.projectSection.musicCatalogue.videos.status.pending'),
      APPROVED: t('profile.editProfile.projectSection.musicCatalogue.videos.status.approved'),
      REJECTED: t('profile.editProfile.projectSection.musicCatalogue.videos.status.rejected')
    }
    
    return (
      <span className={`px-2 py-1 rounded-full text-xs font-medium border ${styles[status]}`}>
        {labels[status]}
      </span>
    )
  }

  const extractVideoId = (url: string): string | null => {
    // YouTube patterns
    const youtubePatterns = [
      /(?:youtube\.com\/watch\?v=|youtu\.be\/)([^&\n?#]+)/,
      /youtube\.com\/embed\/([^&\n?#]+)/
    ]
    
    for (const pattern of youtubePatterns) {
      const match = url.match(pattern)
      if (match) return match[1]
    }
    
    return null
  }

  const isValidYouTubeUrl = (url: string): boolean => {
    // Check if URL starts with https://youtube.com/watch?v= or https://www.youtube.com/watch?v=
    const validPrefixes = [
      'https://youtube.com/watch?v=',
      'https://www.youtube.com/watch?v=',
      'https://youtu.be/',
      'https://www.youtu.be/'
    ]
    
    return validPrefixes.some(prefix => url.startsWith(prefix))
  }

  const handleVideoUrlChange = (url: string) => {
    setVideoUrl(url)
    setUrlError(null)
    
    // Validate URL when user types
    if (url && !isValidYouTubeUrl(url)) {
      setUrlError(t('profile.editProfile.projectSection.musicCatalogue.videos.errors.invalidUrl'))
    }
  }

  if (isLoading) {
    return (
      <div className="flex flex-col gap-4">
        <h3 className="text-lg font-semibold">{t('profile.editProfile.projectSection.musicCatalogue.videos.title')}</h3>
        <p className="text-gray-500">{t('profile.editProfile.projectSection.musicCatalogue.videos.loading')}</p>
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex justify-between items-center mb-2">
        <h3 className="text-lg font-semibold">{t('profile.editProfile.projectSection.musicCatalogue.videos.title')}</h3>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">
          {error}
        </div>
      )}

      {/* Published Videos */}
      {publishedVideos.length > 0 && (
        <div className="flex flex-col gap-2">
          <h4 className="font-medium text-gray-700 flex items-center gap-2">
            <span className="w-2 h-2 bg-green-500 rounded-full"></span>
            {t('profile.editProfile.projectSection.musicCatalogue.videos.published')}
          </h4>
          {publishedVideos.map((video) => {
            const videoId = extractVideoId(video.video_url)
            return (
              <div key={video.id} className="flex flex-col border border-green-200 bg-green-50 rounded-lg p-3">
                <div className="flex items-start justify-between mb-2">
                  <span className="font-medium text-gray-900">{video.caption}</span>
                  <span className="px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800 border border-green-300">
                    ✓ {t('profile.editProfile.projectSection.musicCatalogue.videos.public')}
                  </span>
                </div>
                <a 
                  href={video.video_url} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="text-violet-600 hover:underline break-all text-xs"
                >
                  {video.video_url}
                </a>
                {videoId && (
                  <div className="mt-2">
                    <img 
                      src={`https://img.youtube.com/vi/${videoId}/hqdefault.jpg`}
                      alt={video.caption}
                      className="w-full h-auto rounded"
                    />
                  </div>
                )}
                <button
                  onClick={() => handleDeletePublishedVideo(video.id)}
                  className="mt-2 self-start text-xs text-red-600 hover:text-red-700 hover:underline"
                >
                  {t('profile.editProfile.projectSection.musicCatalogue.videos.deleteVideo')}
                </button>
              </div>
            )
          })}
        </div>
      )}

      {/* Draft Videos - Only show drafts in INPROCESS status */}
      {drafts.filter(draft => draft.status === 'INPROCESS').length > 0 && (
        <div className="flex flex-col gap-2">
          <h4 className="font-medium text-gray-700 flex items-center gap-2">
            <span className="w-2 h-2 bg-yellow-500 rounded-full"></span>
            {t('profile.editProfile.projectSection.musicCatalogue.videos.drafts')}
          </h4>
          {drafts.filter(draft => draft.status === 'INPROCESS').map((draft) => {
            const videoId = extractVideoId(draft.video_url)
            return (
              <div 
                key={draft.id} 
                className={`flex flex-col border rounded-lg p-3 ${
                  draft.status === 'INPROCESS' ? 'border-yellow-200 bg-yellow-50' :
                  draft.status === 'APPROVED' ? 'border-green-200 bg-green-50' :
                  'border-red-200 bg-red-50'
                }`}
              >
                <div className="flex items-start justify-between mb-2">
                  <span className="font-medium text-gray-900">{draft.caption}</span>
                  {getStatusBadge(draft.status)}
                </div>
                
                <a 
                  href={draft.video_url} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="text-violet-600 hover:underline break-all text-xs mb-2"
                >
                  {draft.video_url}
                </a>
                
                {videoId && draft.status !== 'REJECTED' && (
                  <div className="mb-2">
                    <img 
                      src={`https://img.youtube.com/vi/${videoId}/hqdefault.jpg`}
                      alt={draft.caption}
                      className="w-full h-auto rounded opacity-75"
                    />
                  </div>
                )}
                
                {draft.feedback && (
                  <div className="mt-2 p-2 bg-white border border-gray-200 rounded text-sm">
                    <p className="font-medium text-gray-700 mb-1">{t('profile.editProfile.projectSection.musicCatalogue.videos.reviewerComments')}:</p>
                    <p className="text-gray-600">{draft.feedback}</p>
                  </div>
                )}
                
                <div className="flex items-center gap-2 mt-2 text-xs text-gray-500">
                  <span>{t('profile.editProfile.projectSection.musicCatalogue.videos.submitted')}: {new Date(draft.created_at).toLocaleDateString('es-ES')}</span>
                  {draft.reviewed_at && (
                    <span>• {t('profile.editProfile.projectSection.musicCatalogue.videos.reviewed')}: {new Date(draft.reviewed_at).toLocaleDateString('es-ES')}</span>
                  )}
                </div>
                
                <button
                  onClick={() => handleDeleteDraft(draft.id)}
                  className="mt-2 self-start text-xs text-red-600 hover:text-red-700 hover:underline"
                >
                  {t('profile.editProfile.projectSection.musicCatalogue.videos.deleteDraft')}
                </button>
              </div>
            )
          })}
        </div>
      )}

      {publishedVideos.length === 0 && drafts.filter(draft => draft.status === 'INPROCESS').length === 0 && (
        <p className="text-gray-500">{t('profile.editProfile.projectSection.musicCatalogue.videos.noVideos')}</p>
      )}

      <AddButton onClick={openModal} showInfo={false} className="self-start">
        <span>{t('profile.editProfile.projectSection.musicCatalogue.videos.proposeNew')}</span>
      </AddButton>

      <div className="bg-blue-50 border border-violet-200 rounded-lg p-3 text-sm text-violet-800">
        <p className="font-medium mb-1">{t('profile.editProfile.projectSection.musicCatalogue.videos.process.title')}</p>
        <ol className="list-decimal list-inside space-y-1 text-xs">
          <li>{t('profile.editProfile.projectSection.musicCatalogue.videos.process.step1')}</li>
          <li>{t('profile.editProfile.projectSection.musicCatalogue.videos.process.step2')}</li>
          <li>{t('profile.editProfile.projectSection.musicCatalogue.videos.process.step3')}</li>
          <li>{t('profile.editProfile.projectSection.musicCatalogue.videos.process.step4')}</li>
        </ol>
      </div>

      <InfoModal isOpen={isOpen} onClose={closeModal} title={t('profile.editProfile.projectSection.musicCatalogue.videos.modal.title')}>
        <div className="flex flex-col gap-4">
          <div>
            <label className="font-medium block mb-2">{t('profile.editProfile.projectSection.musicCatalogue.videos.modal.captionLabel')}</label>
            <input
              type="text"
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-violet-500 focus:border-transparent"
              value={caption}
              onChange={e => setCaption(e.target.value)}
              placeholder={t('profile.editProfile.projectSection.musicCatalogue.videos.modal.captionPlaceholder')}
              maxLength={200}
            />
            <p className="text-xs text-gray-500 mt-1">{caption.length}/200 {t('profile.editProfile.projectSection.musicCatalogue.videos.modal.captionCounter')}</p>
          </div>
          
          <div>
            <label className="font-medium block mb-2">{t('profile.editProfile.projectSection.musicCatalogue.videos.modal.urlLabel')}</label>
            <input
              type="url"
              className={`w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-violet-500 focus:border-transparent ${
                urlError ? 'border-red-300 bg-red-50' : 'border-gray-300'
              }`}
              value={videoUrl}
              onChange={e => handleVideoUrlChange(e.target.value)}
              placeholder={t('profile.editProfile.projectSection.musicCatalogue.videos.modal.urlPlaceholder')}
            />
            {urlError && (
              <p className="text-xs text-red-600 mt-1">{urlError}</p>
            )}
            {!urlError && (
              <p className="text-xs text-gray-500 mt-1">
                {t('profile.editProfile.projectSection.musicCatalogue.videos.modal.urlFormat')}
              </p>
            )}
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-3 py-2 rounded text-sm">
              {error}
            </div>
          )}

          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3 text-sm text-yellow-800">
            <p className="font-medium mb-1">{t('profile.editProfile.projectSection.musicCatalogue.videos.modal.importantTitle')}</p>
            <p className="text-xs">
              {t('profile.editProfile.projectSection.musicCatalogue.videos.modal.importantMessage')}
            </p>
          </div>
          
          <div className="flex justify-end gap-2 mt-4">
            <DefaultButton 
              onClick={closeModal} 
              style={{ backgroundColor: '#eee', color: '#333' }}
              disabled={isSubmitting}
            >
              {t('profile.editProfile.projectSection.musicCatalogue.videos.modal.cancel')}
            </DefaultButton>
            <DefaultButton 
              onClick={handleSubmitDraft} 
              disabled={!caption || !videoUrl || isSubmitting || !!urlError} 
              style={{ 
                backgroundColor: !caption || !videoUrl || isSubmitting || !!urlError ? 'gray' : '#A78BFA', 
                color: 'white' 
              }}
            >
              {isSubmitting ? t('profile.editProfile.projectSection.musicCatalogue.videos.modal.submitting') : t('profile.editProfile.projectSection.musicCatalogue.videos.modal.submit')}
            </DefaultButton>
          </div>
        </div>
      </InfoModal>
    </div>
  )
}

export default MusicVideos