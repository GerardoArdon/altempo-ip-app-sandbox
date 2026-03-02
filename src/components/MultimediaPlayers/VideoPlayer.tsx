import React, { useEffect, useRef, useState } from "react";

interface YouTubePreviewPlayerProps {
    videoId: string;
    isActive: boolean;
    onPlay: (videoId: string) => void;
}

declare global {
    interface Window {
        YT: any;
        onYouTubeIframeAPIReady: () => void;
    }
}

const YouTubePreviewPlayer: React.FC<YouTubePreviewPlayerProps> = ({ videoId, isActive, onPlay }) => {
    const playerRef = useRef<HTMLDivElement | null>(null);
    const ytPlayerRef = useRef<any>(null);
    const [isValidVideo, setIsValidVideo] = useState<boolean>(true);
    const [extractedVideoId, setExtractedVideoId] = useState<string>('');

    // Extract video ID from various YouTube URL formats
    const extractVideoId = (input: string): string | null => {
        if (!input) return null;

        // If it's already just the video ID (11 characters)
        if (/^[a-zA-Z0-9_-]{11}$/.test(input)) {
            return input;
        }

        // Try to extract from various YouTube URL formats
        const patterns = [
            /(?:youtube\.com\/watch\?v=)([a-zA-Z0-9_-]{11})/,           // https://www.youtube.com/watch?v=VIDEO_ID
            /(?:youtube\.com\/embed\/)([a-zA-Z0-9_-]{11})/,             // https://www.youtube.com/embed/VIDEO_ID
            /(?:youtube\.com\/v\/)([a-zA-Z0-9_-]{11})/,                 // https://www.youtube.com/v/VIDEO_ID
            /(?:youtu\.be\/)([a-zA-Z0-9_-]{11})/,                       // https://youtu.be/VIDEO_ID
            /(?:youtube\.com\/watch\?.*&v=)([a-zA-Z0-9_-]{11})/         // https://www.youtube.com/watch?feature=youtu.be&v=VIDEO_ID
        ];

        for (const pattern of patterns) {
            const match = input.match(pattern);
            if (match && match[1]) {
                return match[1];
            }
        }

        return null;
    };

    // Validate if the videoId comes from a valid YouTube URL format
    const isValidYouTubeVideoId = (id: string): boolean => {
        // Video ID should be 11 characters long and contain only alphanumeric characters, hyphens, and underscores
        const videoIdPattern = /^[a-zA-Z0-9_-]{11}$/;
        return videoIdPattern.test(id);
    }

    // Helper to create the player
    const createPlayer = () => {
        if (playerRef.current && extractedVideoId) {
            ytPlayerRef.current = new window.YT.Player(playerRef.current, {
                height: "100%",
                width: "100%",
                videoId: extractedVideoId,
                playerVars: {
                    autoplay: 0,
                    controls: 1,
                    modestbranding: 1,
                },
                events: {
                    onStateChange: onPlayerStateChange,
                },
            });
        }
    };

    useEffect(() => {
        // Extract and validate video ID
        const extracted = extractVideoId(videoId);
        
        if (!extracted || !isValidYouTubeVideoId(extracted)) {
            console.error('Invalid YouTube video ID or URL:', videoId);
            setIsValidVideo(false);
            setExtractedVideoId('');
            return;
        }

        setIsValidVideo(true);
        setExtractedVideoId(extracted);
    }, [videoId]);

    useEffect(() => {
        if (!extractedVideoId || !isValidVideo) return;

        // Load YouTube IFrame API if not already present
        if (!window.YT || !window.YT.Player) {
            const tag = document.createElement("script");
            tag.src = "https://www.youtube.com/iframe_api";
            document.body.appendChild(tag);
            window.onYouTubeIframeAPIReady = () => {
                createPlayer();
            };
        } else {
            createPlayer();
        }

        return () => {
            if (ytPlayerRef.current) {
                ytPlayerRef.current.destroy();
                ytPlayerRef.current = null;
            }
        };
    }, [extractedVideoId, isValidVideo]);

    const onPlayerStateChange = (event: any) => {
        if (event.data === window.YT.PlayerState.PLAYING) {
            onPlay(extractedVideoId);
        }
    };

    // Pause this player if it is not active
    useEffect(() => {
        if (!isActive && ytPlayerRef.current) {
            ytPlayerRef.current.pauseVideo();
        }
    }, [isActive]);

    // Show error message if video ID is invalid
    if (!isValidVideo) {
        return (
            <div style={{ marginBottom: "20px", width: "100%" }}>
                <div 
                    style={{ 
                        padding: "20px", 
                        backgroundColor: "#fee", 
                        border: "1px solid #fcc",
                        borderRadius: "8px",
                        textAlign: "center"
                    }}
                >
                    <p style={{ color: "#c33", margin: 0, fontSize: "14px" }}>
                        ⚠️ Video ID inválido. Solo se permiten videos de YouTube con formato válido.
                    </p>
                </div>
            </div>
        );
    }

    return (
        <div style={{ marginBottom: "20px", width: "100%" }}>
            {/* Responsive YouTube iframe container */}
            <div style={{ position: "relative", width: "100%", paddingBottom: "56.25%", height: 0 }}>
                <div
                    ref={playerRef}
                    style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%" }}
                ></div>
            </div>
        </div>
    );
};

export default YouTubePreviewPlayer;
