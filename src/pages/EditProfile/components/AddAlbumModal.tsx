import React, { useState, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { InfoModal } from '@/components/Modals'
import { Inputs, Spinner } from '@/components'
import { DefaultButton } from '@/components/Buttons'
import { isValidUrl } from '@/utils/urlValidator'
import { useDiscographyStore } from '../store/useDiscographyStore'
import { fetchSpotifyAlbum, type SpotifyAlbum } from '@/services/spotifyService'

interface AddAlbumModalProps {
  isOpen: boolean
  onClose: () => void
  onSave: (title: string, url: string, cover_image: string | null) => void
  type: 'Album' | 'EP'
}

const AddAlbumModal: React.FC<AddAlbumModalProps> = ({ isOpen, onClose, onSave, type }) => {
  const { t } = useTranslation('common')
  const [url, setUrl] = useState('')
  const [isUrlValid, setIsUrlValid] = useState(false)
  const [spotifyData, setSpotifyData] = useState<SpotifyAlbum | null>(null)
  const [fetchingSpotify, setFetchingSpotify] = useState(false)
  const [spotifyError, setSpotifyError] = useState<string | null>(null)
  const { loading } = useDiscographyStore()

  // Fetch Spotify data when URL changes and is valid
  useEffect(() => {
    const fetchSpotifyData = async () => {
      if (!isUrlValid || !url) {
        setSpotifyData(null)
        setSpotifyError(null)
        return
      }

      setFetchingSpotify(true)
      setSpotifyError(null)

      try {
        const data = await fetchSpotifyAlbum(url)
        setSpotifyData(data)
      } catch (error: any) {
        console.error('Error fetching Spotify data:', error)
        setSpotifyError(error.message || t('profile.editProfile.modals.addAlbum.spotifyError'))
        setSpotifyData(null)
      } finally {
        setFetchingSpotify(false)
      }
    }

    // Debounce the fetch to avoid too many requests
    const timeoutId = setTimeout(fetchSpotifyData, 500)
    return () => clearTimeout(timeoutId)
  }, [url, isUrlValid, t])

  const handleSave = () => {
    if (!spotifyData) return

    const cover_image = spotifyData.images[0]?.url || null
    
    onSave(spotifyData.name, url, cover_image)
  }

  const handleClose = () => {
    if (!loading) {
      onClose()
      setUrl('')
      setSpotifyData(null)
      setSpotifyError(null)
    }
  }

  const handleUrlChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newUrl = e.target.value
    setUrl(newUrl)
    setIsUrlValid(isValidUrl(newUrl))
  }

  const canSave = spotifyData && !fetchingSpotify && !loading

  return (
    <InfoModal isOpen={isOpen} onClose={handleClose} title={type === 'Album' ? t('profile.editProfile.modals.addAlbum.titleAlbum') : t('profile.editProfile.modals.addAlbum.titleEP')}>
      <div className="flex flex-col gap-4">
        <div>
          <Inputs.Text 
            label={t('profile.editProfile.modals.addAlbum.urlLabel')} 
            value={url} 
            onChange={handleUrlChange}
            disabled={loading}
          />
          <div className="flex items-start gap-2 mt-2 p-2 bg-blue-50 border border-blue-200 rounded-lg">
            <svg className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <p className="text-xs text-blue-700">
              {t('profile.editProfile.modals.addAlbum.urlInfo')} <span className="font-mono">https://open.spotify.com/album/...</span>
            </p>
          </div>
        </div>

        {/* Spotify Data Preview */}
        {fetchingSpotify && (
          <div className="flex items-center justify-center gap-2 py-8 bg-gray-50 rounded-lg">
            <Spinner size="sm" />
            <span className="text-sm text-gray-600">{t('profile.editProfile.modals.addAlbum.fetchingSpotify')}</span>
          </div>
        )}

        {spotifyError && (
          <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
            <div className="flex items-start gap-2">
              <svg className="w-5 h-5 text-red-600 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <p className="text-sm text-red-700">{spotifyError}</p>
            </div>
          </div>
        )}

        {spotifyData && !fetchingSpotify && (
          <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
            <div className="flex items-start gap-2 mb-3">
              <svg className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <p className="text-sm text-green-700 font-medium">{t('profile.editProfile.modals.addAlbum.spotifyFound')}</p>
            </div>
            <div className="flex gap-3 items-center">
              <img 
                src={spotifyData.images[0]?.url} 
                alt={spotifyData.name}
                className="w-20 h-20 rounded-lg object-cover flex-shrink-0"
              />
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-gray-900 truncate">{spotifyData.name}</h3>
                <p className="text-sm text-gray-600">{spotifyData.artists.map(a => a.name).join(', ')}</p>
                <p className="text-xs text-gray-500 mt-1">
                  {spotifyData.total_tracks} {spotifyData.total_tracks === 1 ? t('profile.editProfile.modals.addAlbum.track') : t('profile.editProfile.modals.addAlbum.tracks')}
                </p>
              </div>
            </div>
          </div>
        )}
        
        {loading && (
          <div className="flex items-center justify-center gap-2 py-4">
            <Spinner size="sm" />
            <span>{t('profile.editProfile.modals.addAlbum.saving', { type: type === 'Album' ? t('profile.editProfile.modals.addAlbum.album') : t('profile.editProfile.modals.addAlbum.ep') })}</span>
          </div>
        )}
        
        <div className="flex justify-end gap-2 mt-4">
          <DefaultButton onClick={handleClose} disabled={loading}>
            {t('profile.editProfile.modals.addAlbum.cancel')}
          </DefaultButton>
          <DefaultButton 
            onClick={handleSave} 
            disabled={!canSave}
            style={{ 
              backgroundColor: !canSave ? 'gray' : '#36DCDC', 
              padding: "8px 16px" 
            }}
          >
            {loading ? t('profile.editProfile.modals.addAlbum.saving', { type: '' }) : t('profile.editProfile.modals.addAlbum.save')}
          </DefaultButton>
        </div>
      </div>
    </InfoModal>
  )
}

export default AddAlbumModal
