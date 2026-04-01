import { useEffect, useRef } from 'react';
import Hls from 'hls.js';

interface VideoBackgroundProps {
  src: string;
  poster?: string;
  className?: string;
  style?: React.CSSProperties;
  desaturated?: boolean;
}

export const VideoBackground = ({ src, poster, className, style, desaturated }: VideoBackgroundProps) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const isHLS = src.includes('.m3u8');

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (isHLS) {
      if (Hls.isSupported()) {
        const hls = new Hls();
        hls.loadSource(src);
        hls.attachMedia(video);
        return () => hls.destroy();
      } else if (video.canPlayType('application/vnd.apple.mpegurl')) {
        video.src = src;
      }
    } else {
      video.src = src;
    }
  }, [src, isHLS]);

  return (
    <video
      ref={videoRef}
      poster={poster}
      className={className}
      muted
      autoPlay
      loop
      playsInline
      style={{ 
        ...style,
        filter: desaturated ? 'saturate(0)' : (style?.filter || 'none') 
      }}
    />
  );
};
