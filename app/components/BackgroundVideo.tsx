"use client";

import { useEffect, useRef } from "react";

interface BackgroundVideoProps {
  src: string | null;
}

export default function BackgroundVideo({ src }: BackgroundVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (src) {
      video.src = src;
      video.play().catch(() => {});
    } else {
      video.pause();
      video.removeAttribute("src");
      video.load();
    }
  }, [src]);

  return (
    <video
      ref={videoRef}
      autoPlay
      muted
      loop
      playsInline
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        objectFit: "cover",
        opacity: src ? 0.55 : 0,
        transition: "opacity 0.6s ease",
        zIndex: 0,
        pointerEvents: "none",
      }}
    />
  );
}
