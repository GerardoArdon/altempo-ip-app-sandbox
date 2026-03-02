// Spotify API types
export interface SpotifyAlbum {
  id: string
  name: string
  album_type: 'album' | 'single' | 'compilation'
  total_tracks: number
  release_date: string
  release_date_precision: 'year' | 'month' | 'day'
  images: Array<{
    url: string
    height: number
    width: number
  }>
  artists: Array<{
    id: string
    name: string
    external_urls: {
      spotify: string
    }
  }>
  tracks: {
    items: Array<{
      id: string
      name: string
      track_number: number
      duration_ms: number
      artists: Array<{
        id: string
        name: string
      }>
      preview_url: string | null
      explicit: boolean
    }>
  }
  external_urls: {
    spotify: string
  }
  label?: string
  popularity?: number
  genres?: string[]
  copyrights?: Array<{
    text: string
    type: string
  }>
}

/**
 * Extract Spotify Album ID from various URL formats
 * Supports:
 * - https://open.spotify.com/album/2up3OPMp9Tb4dAKM2erWXQ
 * - https://open.spotify.com/intl-es/album/5ml8UPImaD5c3x3YwQTaeS?si=...
 * - https://open.spotify.com/album/2up3OPMp9Tb4dAKM2erWXQ?si=...
 * - spotify:album:2up3OPMp9Tb4dAKM2erWXQ
 */
export const extractSpotifyAlbumId = (url: string): string | null => {
  // Pattern 1: https://open.spotify.com/album/{id} or https://open.spotify.com/intl-XX/album/{id}
  // This pattern handles both standard URLs and internationalized URLs (intl-es, intl-en, etc.)
  const webPattern = /open\.spotify\.com\/(?:intl-[a-z]{2}\/)?album\/([a-zA-Z0-9]+)/
  const webMatch = url.match(webPattern)
  if (webMatch) return webMatch[1]

  // Pattern 2: spotify:album:{id}
  const uriPattern = /spotify:album:([a-zA-Z0-9]+)/
  const uriMatch = url.match(uriPattern)
  if (uriMatch) return uriMatch[1]

  // If it's already just an ID (alphanumeric string)
  if (/^[a-zA-Z0-9]+$/.test(url)) return url

  return null
}

/**
 * Get Spotify access token using Client Credentials Flow
 */
const getSpotifyAccessToken = async (): Promise<string> => {
  const clientId = atpenv.ATP_SPOTIFY_CLIENT_ID
  const clientSecret = atpenv.ATP_SPOTIFY_CLIENT_SECRET

  if (!clientId || !clientSecret) {
    throw new Error('Spotify credentials not configured')
  }

  const credentials = btoa(`${clientId}:${clientSecret}`)

  try {
    const response = await fetch('https://accounts.spotify.com/api/token', {
      method: 'POST',
      headers: {
        'Authorization': `Basic ${credentials}`,
        'Content-Type': 'application/x-www-form-urlencoded'
      },
      body: 'grant_type=client_credentials'
    })

    if (!response.ok) {
      throw new Error('Failed to authenticate with Spotify')
    }

    const data = await response.json()
    return data.access_token
  } catch (error) {
    console.error('Error getting Spotify access token:', error)
    throw new Error('Failed to authenticate with Spotify')
  }
}

/**
 * Fetch album data from Spotify API
 */
export const fetchSpotifyAlbum = async (albumUrl: string): Promise<SpotifyAlbum> => {
  const albumId = extractSpotifyAlbumId(albumUrl)

  if (!albumId) {
    throw new Error('Invalid Spotify album URL')
  }

  try {
    const accessToken = await getSpotifyAccessToken()

    const response = await fetch(
      `https://api.spotify.com/v1/albums/${albumId}`,
      {
        headers: {
          'Authorization': `Bearer ${accessToken}`
        }
      }
    )

    if (!response.ok) {
      if (response.status === 404) {
        throw new Error('Album no encontrado en Spotify')
      }
      
      if (response.status === 401) {
        throw new Error('Error de autenticación con Spotify')
      }

      throw new Error('Error al cargar datos del álbum desde Spotify')
    }

    const data: SpotifyAlbum = await response.json()
    return data
  } catch (error: any) {
    console.error('Error fetching Spotify album:', error)
    
    // Re-throw with original message if it's one of our custom errors
    if (error.message.includes('encontrado') || 
        error.message.includes('autenticación') || 
        error.message.includes('Invalid')) {
      throw error
    }

    throw new Error('Error al cargar datos del álbum desde Spotify')
  }
}

/**
 * Format duration from milliseconds to MM:SS
 */
export const formatDuration = (ms: number): string => {
  const totalSeconds = Math.floor(ms / 1000)
  const minutes = Math.floor(totalSeconds / 60)
  const seconds = totalSeconds % 60
  return `${minutes}:${seconds.toString().padStart(2, '0')}`
}

/**
 * Calculate total album duration
 */
export const calculateTotalDuration = (tracks: SpotifyAlbum['tracks']['items']): string => {
  const totalMs = tracks.reduce((sum, track) => sum + track.duration_ms, 0)
  const totalMinutes = Math.floor(totalMs / 60000)
  const totalSeconds = Math.floor((totalMs % 60000) / 1000)
  
  if (totalMinutes >= 60) {
    const hours = Math.floor(totalMinutes / 60)
    const minutes = totalMinutes % 60
    return `${hours}h ${minutes}m`
  }
  
  return `${totalMinutes}m ${totalSeconds}s`
}

/**
 * Format release date
 */
export const formatReleaseDate = (date: string, precision: string): string => {
  const dateObj = new Date(date)
  
  switch (precision) {
    case 'day':
      return dateObj.toLocaleDateString('es-ES', { 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
      })
    case 'month':
      return dateObj.toLocaleDateString('es-ES', { 
        year: 'numeric', 
        month: 'long' 
      })
    case 'year':
      return dateObj.getFullYear().toString()
    default:
      return date
  }
}
