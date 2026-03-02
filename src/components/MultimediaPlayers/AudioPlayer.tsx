import React, { useEffect, useRef, useState } from "react";

// Platform detection types
type Platform = 'soundcloud' | 'spotify' | 'unknown'

// Helper function to detect platform and convert URL to embed format
const detectPlatform = (url: string): Platform => {
  if (url.includes('soundcloud.com')) return 'soundcloud'
  if (url.includes('spotify.com') || url.startsWith('spotify:')) return 'spotify'
  return 'unknown'
}

const convertToEmbedUrl = (url: string, platform: Platform): string => {
  if (platform === 'spotify') {
    // Handle Spotify URIs (e.g., spotify:track:6rqhFgbbKwnb9MLmUQDhG6)
    const uriRegex = /spotify:(track|album|artist|playlist|episode|show):([a-zA-Z0-9]+)/
    const uriMatch = url.match(uriRegex)
    
    if (uriMatch) {
      const [, type, id] = uriMatch
      return `https://open.spotify.com/embed/${type}/${id}`
    }
    
    // Handle Spotify URLs with optional locale prefix (e.g., https://open.spotify.com/intl-es/track/6rqhFgbbKwnb9MLmUQDhG6?si=123abc)
    // Also handles regular URLs without locale (e.g., https://open.spotify.com/track/6rqhFgbbKwnb9MLmUQDhG6?si=123abc)
    const urlRegex = /spotify\.com\/(?:intl-[a-z]{2}\/)?(track|album|artist|playlist|episode|show)\/([a-zA-Z0-9]+)/
    const urlMatch = url.match(urlRegex)
    
    if (urlMatch) {
      const [, type, id] = urlMatch
      return `https://open.spotify.com/embed/${type}/${id}`
    }
    
    // If already an embed URL, return as-is
    if (url.includes('/embed/')) {
      return url
    }
    
    // Fallback: return original URL
    return url
  }
  return url // SoundCloud URLs are used as-is
}

// Define the SoundCloud Widget interface for better type safety
interface SoundCloudWidget {
  bind: (event: string, callback: () => void) => void;
  pause: () => void;
  play: () => void;
  seekTo: (milliseconds: number) => void;
}

// Define the props for the component
interface SoundCloudPreviewPlayerProps {
  trackUrl: string;
  songTitle: string;
  isActive: boolean;
  onPlay: (trackUrl: string) => void;
}

// Add SC to the window object to inform TypeScript about the global variable
declare global {
  interface Window {
    SC: {
      Widget: {
        (iframe: HTMLIFrameElement): SoundCloudWidget;
        Events: {
          PLAY: string;
          PAUSE: string;
          PLAY_PROGRESS: string;
        };
      };
    };
  }
}

const SoundCloudPreviewPlayer: React.FC<SoundCloudPreviewPlayerProps> = ({ trackUrl, songTitle, isActive, onPlay }) => {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const widgetRef = useRef<SoundCloudWidget | null>(null);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [progress, setProgress] = useState<number>(0);
  const [elapsedTime, setElapsedTime] = useState<number>(0);
  const startTimeRef = useRef<number | null>(null);
  const progressBarContainerRef = useRef<HTMLDivElement>(null);
  const [barCount, setBarCount] = useState(30); // Default bar count
  
  // Detect platform and convert URL
  const platform = detectPlatform(trackUrl)
  const embedUrl = convertToEmbedUrl(trackUrl, platform)

  // This effect will calculate and set the number of bars based on the container width
  useEffect(() => {
    const calculateBarCount = () => {
      if (progressBarContainerRef.current) {
        const containerWidth = progressBarContainerRef.current.offsetWidth;
        // Each bar is 4px wide (w-1) and has a 4px gap (gap-1), so each takes 8px.
        const newBarCount = Math.floor(containerWidth / 8);
        setBarCount(newBarCount);
      }
    };

    // Calculate on initial render
    calculateBarCount();

    // Use ResizeObserver to recalculate on container resize
    const resizeObserver = new ResizeObserver(calculateBarCount);
    if (progressBarContainerRef.current) {
      resizeObserver.observe(progressBarContainerRef.current);
    }

    // Cleanup observer on component unmount
    return () => {
      resizeObserver.disconnect();
    };
  }, []);

  const soundWaveBars = Array(barCount).fill(0);

  useEffect(() => {
    // Only load SoundCloud Widget API for SoundCloud tracks
    if (platform !== 'soundcloud') return
    
    const script = document.createElement("script");
    script.src = "https://w.soundcloud.com/player/api.js";
    script.async = true;
    script.onload = () => {
      if (window.SC && iframeRef.current) {
        widgetRef.current = window.SC.Widget(iframeRef.current);

        widgetRef.current.bind(window.SC.Widget.Events.PLAY, () => {
          setIsPlaying(true);
          startTimeRef.current = Date.now();
          onPlay(trackUrl); // notify parent that this track is playing
        });

        widgetRef.current.bind(window.SC.Widget.Events.PAUSE, () => {
          setIsPlaying(false);
          startTimeRef.current = null;
        });

        widgetRef.current.bind(window.SC.Widget.Events.PLAY_PROGRESS, () => {
          if (startTimeRef.current) {
            const elapsed = (Date.now() - startTimeRef.current) / 1000;
            setElapsedTime(elapsed);
            if (elapsed >= 30) {
              widgetRef.current?.pause();
              setProgress(100);
            } else {
              setProgress((elapsed / 30) * 100);
            }
          }
        });
      }
    };
    document.body.appendChild(script);

    return () => {
      // Clean up the script when the component unmounts
      if (script.parentNode) {
        document.body.removeChild(script);
      }
    };
  }, [onPlay, trackUrl, platform]);

  // Pause if this player is no longer active
  useEffect(() => {
    if (!isActive && widgetRef.current) {
      widgetRef.current.pause();
    }
  }, [isActive]);

  const handlePlayPause = () => {
    // Only SoundCloud supports programmatic play/pause
    if (platform === 'soundcloud' && widgetRef.current) {
      if (isPlaying) {
        widgetRef.current.pause();
      } else {
        widgetRef.current.seekTo(0);
        widgetRef.current.play();
      }
    }
    // For Spotify, user must interact with the embed directly
  };

  const formatTime = (seconds: number) => {
    const flooredSeconds = Math.floor(seconds);
    const min = Math.floor(flooredSeconds / 60);
    const sec = flooredSeconds % 60;
    return `${min}:${sec < 10 ? '0' : ''}${sec}`;
  };

  return (
    <div className="text-white rounded-lg font-sans flex flex-col gap-2">
      <p className="text-sm text-gray-600">{songTitle}</p>
      
      {/* Show custom controls only for SoundCloud */}
      {platform === 'soundcloud' && (
        <div className="flex items-center gap-3">
          {/* Play/Pause Button */}
          <button onClick={handlePlayPause} className="focus:outline-none">
            {isPlaying ? (
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="6" y="5" width="4" height="14" rx="1" fill="#A78BFA"/>
                <rect x="14" y="5" width="4" height="14" rx="1" fill="#A78BFA"/>
              </svg>
            ) : (
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M8 6.84658C8 5.78199 8.93839 5 10.0029 5H10.0033C10.5456 5 11.0663 5.21684 11.4478 5.59052L16.9552 11.0033C17.7556 11.791 17.7556 13.059 16.9552 13.8467L11.4478 19.2595C11.0663 19.6332 10.5456 19.85 10.0033 19.85H10.0029C8.93839 19.85 8 18.968 8 17.9034V6.84658Z" fill="#A78BFA"/>
              </svg>
            )}
          </button>

          {/* Sound Wave Progress Bar */}
          <div ref={progressBarContainerRef} className="flex-grow flex items-center gap-1 h-6">
            {soundWaveBars.map((_, index) => {
              const isActiveBar = (progress / 100) * soundWaveBars.length > index;
              return (
                <div
                  key={index}
                  className="w-1 h-4 rounded-full"
                  style={{
                    backgroundColor: isActiveBar ? '#A78BFA' : '#CCCCCC',
                    transition: 'background-color 0.2s ease'
                  }}
                ></div>
              );
            })}
          </div>

          {/* Timer */}
          <p className="text-sm text-gray-400 w-10 text-right">{formatTime(elapsedTime)}</p>
        </div>
      )}

      {/* Platform-specific embed */}
      {platform === 'soundcloud' ? (
        <iframe
          ref={iframeRef}
          title={`SoundCloud Player - ${trackUrl}`}
          width="100%"
          height="80"
          scrolling="no"
          frameBorder="no"
          allow="autoplay"
          style={{ display: "none" }}
          src={`https://w.soundcloud.com/player/?url=${encodeURIComponent(
            trackUrl
          )}&auto_play=false&hide_related=true&show_comments=false&show_user=false&show_reposts=false&visual=false`}
        ></iframe>
      ) : platform === 'spotify' ? (
        <iframe
          title={`Spotify Player - ${trackUrl}`}
          src={embedUrl}
          width="100%"
          height="80"
          frameBorder="0"
          allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
          loading="lazy"
          style={{ borderRadius: "12px" }}
        />
      ) : (
        <div className="text-sm text-gray-400 mt-2">
          Plataforma no soportada. Por favor usa SoundCloud o Spotify.
        </div>
      )}
    </div>
  );
};

export default SoundCloudPreviewPlayer;