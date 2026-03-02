import { useEffect, useRef } from "react"
import Songs from "./rightBarComponents/Songs"
import Albums from "./rightBarComponents/Albums"
import EPs from "./rightBarComponents/EPs"
import { useAuthStore } from "@/store/authStore"
import { useDiscographyStore } from "@/pages/EditProfile/store/useDiscographyStore"
import Videos from "./rightBarComponents/Videos"

const RightbarMetricsProfile = () => {

    const { singles, albums, videos, fetchSingles, fetchAlbums, fetchVideos, loading, hasFetchedProject, clearProjectData } = useDiscographyStore()
    const { musicProjectId } = useAuthStore()
    const previousProjectId = useRef<number | null>(null) 

    useEffect(() => {
        if (previousProjectId.current !== null && 
            previousProjectId.current !== musicProjectId && 
            previousProjectId.current !== undefined) {
            clearProjectData(previousProjectId.current)
        }
        previousProjectId.current = musicProjectId || null
    }, [musicProjectId, clearProjectData])

    useEffect(() => {
        if (!musicProjectId || hasFetchedProject(musicProjectId)) return
        fetchSingles(musicProjectId)
        fetchAlbums(musicProjectId)
        fetchVideos(musicProjectId)
    }, [fetchSingles, fetchAlbums, fetchVideos, musicProjectId, hasFetchedProject])

    // Separate albums and EPs based on type
    const albumList = albums.filter(album => album.type === 'ALBUM')
    const epList = albums.filter(album => album.type === 'EP')

    return (
        <div className="flex flex-col gap-4">
            <Songs songs={singles} isLoading={loading} />
            <Albums albums={albumList} isLoading={loading} />
            <EPs eps={epList} isLoading={loading} />
            <Videos videos={videos} isLoading={loading} />
        </div>
    )
}

export default RightbarMetricsProfile