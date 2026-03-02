import { useEffect, useState } from "react"
import Songs from "../../Profile/components/rightBarComponents/Songs"
import Albums from "../../Profile/components/rightBarComponents/Albums"
import EPs from "../../Profile/components/rightBarComponents/EPs"
import Videos from "../../Profile/components/rightBarComponents/Videos"
import { api } from "@/services/apiService"
import { isSuccessStatusCode } from "@/utils/apiUtils"
import { Single, Video } from "@/types/discography.model"
import { useDiscographyStore } from "@/pages/EditProfile/store/useDiscographyStore"

interface PublicRightbarMetricsProfileProps {
  musicProjectId: string
}

/**
 * Helper function to check if a URL is from a supported platform
 * Currently supports: SoundCloud and Spotify
 */
const isSupportedPlatform = (url: string): boolean => {
  if (!url) return false
  return url.includes('soundcloud.com') || url.includes('spotify.com') || url.startsWith('spotify:')
}

const PublicRightbarMetricsProfile: React.FC<PublicRightbarMetricsProfileProps> = ({ musicProjectId }) => {
    const [singles, setSingles] = useState<Single[]>([])
    const [isLoadingSingles, setIsLoadingSingles] = useState<boolean>(true)
    const [videos] = useState<Video[]>([])

    const { albums, fetchAlbums, fetchVideos, loading, hasFetchedProject } = useDiscographyStore();

    useEffect(() => {
        const fetchSingles = async () => {
            if (!musicProjectId) return
            
            setIsLoadingSingles(true)
            try {
                const response = await api.get<{ results: Single[] }>(`/musician/projects/${musicProjectId}/singles/`)
                if (response && isSuccessStatusCode(response.status)) {
                    // Filter out singles with unsupported platforms (only show SoundCloud and Spotify)
                    const supportedSingles = response.data.results.filter(single => 
                        isSupportedPlatform(single.url_link)
                    )
                    setSingles(supportedSingles)
                } else {
                    console.error('Failed to fetch singles:', response?.message)
                }
            } catch (error: any) {
                console.error('Failed to fetch singles:', error.message)
            } finally {
                setIsLoadingSingles(false)
            }
        }

        fetchSingles()
    }, [musicProjectId])

    useEffect(() => {
        if (!musicProjectId || hasFetchedProject(parseInt(musicProjectId))) return
        fetchAlbums(parseInt(musicProjectId))
        fetchVideos(parseInt(musicProjectId))
    }, [fetchAlbums, fetchVideos, musicProjectId, hasFetchedProject])

    // Separate albums and EPs based on type
    const albumList = albums.filter(album => album.type === 'ALBUM')
    const epList = albums.filter(album => album.type === 'EP')

    return (
        <div className="flex flex-col gap-4">
            <Songs songs={singles} isLoading={isLoadingSingles} />
            <Albums albums={albumList} isLoading={loading} />
            <EPs eps={epList} isLoading={loading} />
            <Videos videos={videos} isLoading={loading} />
        </div>
    )
}

export default PublicRightbarMetricsProfile
