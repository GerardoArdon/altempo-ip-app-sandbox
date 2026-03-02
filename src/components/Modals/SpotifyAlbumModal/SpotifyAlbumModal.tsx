import React, { useEffect, useState } from 'react'
import InfoModal from '@/components/Modals/InfoModal/InfoModal'
import { Spinner } from '@/components'
import {
    fetchSpotifyAlbum,
    formatDuration,
    calculateTotalDuration,
    formatReleaseDate,
    type SpotifyAlbum
} from '@/services/spotifyService'

interface SpotifyAlbumModalProps {
    isOpen: boolean
    onClose: () => void
    albumUrl: string
    albumTitle?: string
}

const SpotifyAlbumModal: React.FC<SpotifyAlbumModalProps> = ({
    isOpen,
    onClose,
    albumUrl,
    albumTitle
}) => {

    const [album, setAlbum] = useState<SpotifyAlbum | null>(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState<string | null>(null)
    const [playingTrackId, setPlayingTrackId] = useState<string | null>(null)
    const [audioPlayer, setAudioPlayer] = useState<HTMLAudioElement | null>(null)

    useEffect(() => {
        if (isOpen && albumUrl) {
            loadAlbumData()
        }
        
        // Cleanup audio when modal closes
        return () => {
            if (audioPlayer) {
                audioPlayer.pause()
                audioPlayer.src = ''
            }
        }
    }, [isOpen, albumUrl])

    const handlePlayPreview = (trackId: string, previewUrl: string | null) => {
        if (!previewUrl) {
            alert('Vista previa no disponible para esta canción')
            return
        }

        // If clicking the same track, toggle pause/play
        if (playingTrackId === trackId && audioPlayer) {
            if (audioPlayer.paused) {
                audioPlayer.play()
            } else {
                audioPlayer.pause()
                setPlayingTrackId(null)
                return
            }
            return
        }

        // Stop current audio if playing
        if (audioPlayer) {
            audioPlayer.pause()
            audioPlayer.src = ''
        }

        // Create new audio player
        const audio = new Audio(previewUrl)
        audio.volume = 0.5 // Set volume to 50%
        
        audio.addEventListener('ended', () => {
            setPlayingTrackId(null)
        })

        audio.addEventListener('error', () => {
            alert('Error al reproducir la vista previa')
            setPlayingTrackId(null)
        })

        audio.play().catch(err => {
            console.error('Error playing audio:', err)
            alert('Error al reproducir la vista previa')
            setPlayingTrackId(null)
        })

        setAudioPlayer(audio)
        setPlayingTrackId(trackId)
    }

    // const stopPreview = () => {
    //     if (audioPlayer) {
    //         audioPlayer.pause()
    //         audioPlayer.src = ''
    //         setAudioPlayer(null)
    //     }
    //     setPlayingTrackId(null)
    // }

    const loadAlbumData = async () => {
        setLoading(true)
        setError(null)

        try {
            const data = await fetchSpotifyAlbum(albumUrl)
            setAlbum(data)
        } catch (err: any) {
            console.error('Error loading album:', err)
            setError(err.message || 'Error al cargar el álbum')
        } finally {
            setLoading(false)
        }
    }

    const renderContent = () => {
        if (loading) {
            return (
                <div className="flex flex-col items-center justify-center py-12">
                    <Spinner size="lg" />
                    <p className="mt-4 text-gray-600">Cargando información del álbum...</p>
                </div>
            )
        }

        if (error) {
            return (
                <div className="flex flex-col items-center justify-center py-12">
                    <div className="bg-red-50 border border-red-200 rounded-lg p-4 text-center">
                        <svg
                            className="w-12 h-12 text-red-400 mx-auto mb-3"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                            />
                        </svg>
                        <p className="text-red-700 font-medium">{error}</p>
                        <button
                            onClick={loadAlbumData}
                            className="mt-4 px-4 py-2 bg-red-100 text-red-700 rounded-lg hover:bg-red-200 transition-colors"
                        >
                            Reintentar
                        </button>
                    </div>
                </div>
            )
        }

        if (!album) {
            return (
                <div className="py-12 text-center text-gray-500">
                    No se pudo cargar la información del álbum
                </div>
            )
        }

        const totalDuration = calculateTotalDuration(album.tracks.items)
        const releaseDate = formatReleaseDate(album.release_date, album.release_date_precision)

        return (
            <div className="flex flex-col gap-6 max-h-[80vh] overflow-y-auto">
                {/* Album Header */}
                <div className="flex gap-6">
                    {/* Album Cover */}
                    <div className="flex-shrink-0">
                        <img
                            src={album.images[0]?.url}
                            alt={album.name}
                            className="w-48 h-48 rounded-lg shadow-lg object-cover"
                        />
                    </div>

                    {/* Album Info */}
                    <div className="flex-1 flex flex-col justify-between">
                        <div>
                            <h2 className="text-3xl font-bold text-gray-900 mb-2">
                                {album.name}
                            </h2>
                            <p className="text-lg text-gray-600 mb-4">
                                {album.artists.map(artist => artist.name).join(', ')}
                            </p>

                            {/* Metadata */}
                            <div className="flex flex-wrap gap-4 text-sm text-gray-600">
                                <div className="flex items-center gap-1">
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                    </svg>
                                    <span>{releaseDate}</span>
                                </div>
                                <div className="flex items-center gap-1">
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    </svg>
                                    <span>{totalDuration}</span>
                                </div>
                                <div className="flex items-center gap-1">
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3" />
                                    </svg>
                                    <span>{album.total_tracks} {album.total_tracks === 1 ? 'canción' : 'canciones'}</span>
                                </div>
                            </div>
                            {album.label && (
                                <p className="text-sm text-gray-500 mt-2">
                                    <span className="font-medium">Sello:</span> {album.label}
                                </p>
                            )}
                        </div>
                    </div>
                </div>

                {/* Album Type Badge */}
                <div className="flex gap-2 flex-shrink-0">
                    <span className="px-3 py-1 bg-violet-100 text-violet-700 rounded-full text-xs font-medium uppercase">
                        {album.album_type === 'album' ? 'Álbum' : album.album_type === 'single' ? 'Single' : 'Compilación'}
                    </span>
                </div>

                {/* Track List */}
                <div className="flex-shrink-0">
                    <h3 className="font-semibold text-lg mb-3 flex items-center gap-2">
                        <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3" />
                        </svg>
                        Lista de canciones
                    </h3>
                    <div className="border border-gray-200 rounded-lg overflow-hidden max-h-64 overflow-y-auto">
                        {album.tracks.items.map((track, index) => (
                            <div
                                key={track.id}
                                className={`flex items-center justify-between p-3 hover:bg-gray-50 transition-colors ${index !== album.tracks.items.length - 1 ? 'border-b border-gray-100' : ''
                                    }`}
                            >
                                <div className="flex items-center gap-3 flex-1">
                                    {/* Play button */}
                                    <button
                                        onClick={() => handlePlayPreview(track.id, track.preview_url)}
                                        className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-colors ${
                                            track.preview_url
                                                ? playingTrackId === track.id
                                                    ? 'bg-violet-600 hover:bg-violet-700 text-white'
                                                    : 'bg-gray-200 hover:bg-violet-600 hover:text-white text-gray-600'
                                                : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                                        }`}
                                        disabled={!track.preview_url}
                                        title={track.preview_url ? 'Reproducir vista previa' : 'Vista previa no disponible'}
                                    >
                                        {playingTrackId === track.id ? (
                                            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                                                <path d="M6 4h4v16H6V4zm8 0h4v16h-4V4z"/>
                                            </svg>
                                        ) : (
                                            <svg className="w-4 h-4 ml-0.5" fill="currentColor" viewBox="0 0 24 24">
                                                <path d="M8 5v14l11-7z"/>
                                            </svg>
                                        )}
                                    </button>
                                    
                                    <span className="text-gray-400 font-medium w-6 text-right text-sm">
                                        {track.track_number}
                                    </span>
                                    <div className="flex-1">
                                        <p className="font-medium text-gray-900 text-sm">
                                            {track.name}
                                            {track.explicit && (
                                                <span className="ml-2 px-1.5 py-0.5 bg-gray-200 text-gray-600 text-xs rounded">
                                                    E
                                                </span>
                                            )}
                                        </p>
                                        {track.artists.length > 0 && (
                                            <p className="text-xs text-gray-500">
                                                {track.artists.map(artist => artist.name).join(', ')}
                                            </p>
                                        )}
                                    </div>
                                </div>
                                <span className="text-sm text-gray-500 ml-4">
                                    {formatDuration(track.duration_ms)}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Copyright Info */}
                {album.copyrights && album.copyrights.length > 0 && (
                    <div className="text-xs text-gray-500 border-t pt-4 flex-shrink-0">
                        {album.copyrights.map((copyright, index) => (
                            <p key={index}>{copyright.text}</p>
                        ))}
                    </div>
                )}

                {/* Open in Spotify Button */}
                <div className="flex gap-3 pt-4 border-t flex-shrink-0">
                    <a
                        href={album.external_urls.spotify}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 px-4 py-2.5 bg-[#1DB954] hover:bg-[#1ed760] text-white rounded-lg font-medium transition-colors flex items-center justify-center gap-2"
                    >
                        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z" />
                        </svg>
                        Abrir en Spotify
                    </a>
                    <button
                        onClick={onClose}
                        className="px-6 py-2.5 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg font-medium transition-colors"
                    >
                        Cerrar
                    </button>
                </div>
            </div>
        )
    }

    return (
        <InfoModal
            isOpen={isOpen}
            onClose={onClose}
            title={albumTitle || 'Detalles del Álbum'}
            style="max-w-3xl"
        >
            {renderContent()}
        </InfoModal>
    )
}

export default SpotifyAlbumModal
