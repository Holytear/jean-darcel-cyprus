'use client';

import { useEffect, useRef } from 'react';

interface CloudinaryVideoProps {
  publicId: string;
  className?: string;
  autoPlay?: boolean;
  loop?: boolean;
  muted?: boolean;
  playsInline?: boolean;
  quality?: 'auto' | 'best' | 'good' | 'eco' | 'low';
  width?: number;
  height?: number;
}

export function CloudinaryVideo({
  publicId,
  className = '',
  autoPlay = true,
  loop = true,
  muted = true,
  playsInline = true,
  quality = 'auto',
  width,
  height,
}: CloudinaryVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const cloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;

  useEffect(() => {
    if (videoRef.current && autoPlay) {
      videoRef.current.play().catch((error) => {
        console.log('Video autoplay failed:', error);
      });
    }
  }, [autoPlay]);

  const videoUrl = `https://res.cloudinary.com/${cloudName}/video/upload/q_${quality}${width ? `,w_${width}` : ''}${height ? `,h_${height}` : ''}/${publicId}.mp4`;

  return (
    <video
      ref={videoRef}
      className={className}
      autoPlay={autoPlay}
      loop={loop}
      muted={muted}
      playsInline={playsInline}
      preload="auto"
    >
      <source src={videoUrl} type="video/mp4" />
      Tarayıcınız video oynatmayı desteklemiyor.
    </video>
  );
}

