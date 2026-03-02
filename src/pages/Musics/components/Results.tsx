import { memo, useMemo, useRef, useEffect } from "react"
import { Link, useSearchParams } from "react-router-dom"
import { useTranslation } from "react-i18next"
import ImageProfile from "@assets/images/image-profile.webp"
import Masonry from "react-masonry-css"

interface Artist {
    id: number
    name: string
    profile_image?: string | null
}

interface ResultsProps {
    musicProject: Artist[]
    mod: number
    hasMore: boolean
    loadingMore: boolean
    loadNextPage: () => void
}

interface ArtistCardProps {
    artist: Artist
    queryString: string
    index: number
}

const ArtistCard = memo(
    ({ artist, queryString, index }: ArtistCardProps) => {
        // Usar index para alternar altura
        const heightClass = index % 2 === 0 ? "h-64" : "h-96"
        const imageSrc = useMemo(() => artist.profile_image || ImageProfile, [artist.profile_image])
        const href = queryString ? `/profile/musician/${artist.id}?${queryString}` : `/profile/musician/${artist.id}`

        return (
            <Link
                to={href}
                className="relative block w-full border rounded-xl overflow-hidden bg-gray-100 hover:scale-105 duration-300"
                style={{ breakInside: "avoid" }}
            >
                <img
                    src={imageSrc}
                    alt={artist.name}
                    className={`w-full object-cover ${heightClass}`}
                    loading="lazy"
                    decoding="async"
                    width={320}
                    height={index % 2 === 0 ? 256 : 384}
                    style={{ display: 'block' }}
                />
                <div className="w-full bg-gradient-to-t from-black/70 to-transparent text-white p-4 absolute bottom-0 left-0 right-0">
                    <h3 className="text-lg font-bold text-center m-0">{artist.name}</h3>
                </div>
            </Link>
        )
    },
    (prev, next) =>
        prev.artist.id === next.artist.id &&
        prev.artist.profile_image === next.artist.profile_image &&
        prev.queryString === next.queryString
)

ArtistCard.displayName = "ArtistCard"

const Results = ({ musicProject, hasMore, loadingMore, loadNextPage }: ResultsProps) => {
    const [searchParams] = useSearchParams();
    const { t } = useTranslation("common");
    const queryString = searchParams.toString();
    const skeletonRef = useRef<HTMLDivElement | null>(null);

    useEffect(() => {
        if (!hasMore || loadingMore) return;
        const observer = new IntersectionObserver(
            entries => {
                if (entries[0].isIntersecting) loadNextPage();
            },
            { rootMargin: "200px" }
        );
        const current = skeletonRef.current;
        if (current) observer.observe(current);
        return () => {
            if (current) observer.unobserve(current);
            observer.disconnect();
        };
    }, [hasMore, loadingMore, loadNextPage]);

    const breakpointColumnsObj = useMemo(() => ({
        default: 4,
        1400: 4,
        1100: 3,
        800: 2,
        500: 1,
    }), []);

    if (!musicProject.length && !loadingMore) {
        return (
            <div className="w-full flex flex-col items-center justify-center py-16 text-gray-400">
                    <svg width="64" height="64" fill="none" viewBox="0 0 64 64" className="mb-4">
                      <circle cx="32" cy="32" r="32" fill="#e5e7eb"/>
                      <path d="M32 22a8 8 0 1 1 0 16 8 8 0 0 1 0-16zm0 18c-7.732 0-14 3.134-14 7v3h28v-3c0-3.866-6.268-7-14-7z" fill="#9ca3af"/>
                    </svg>
                <p className="text-lg font-semibold">{t('music.emptyMusiciansTitle')}</p>
                <p className="text-sm mt-2">{t('music.emptyMusiciansDescription')}</p>
            </div>
        );
    }

    return (
        <div className="w-full p-5 relative">
            <Masonry
                breakpointCols={breakpointColumnsObj}
                className="flex gap-5"
                columnClassName="flex flex-col gap-5"
            >
                {musicProject.map((artist, index) => (
                    <ArtistCard key={artist.id} artist={artist} queryString={queryString} index={index} />
                ))}
                {hasMore && (
                    <div ref={skeletonRef} className="w-full h-64 rounded-xl bg-gray-200" />
                )}
            </Masonry>
        </div>
    );
}

export default Results
