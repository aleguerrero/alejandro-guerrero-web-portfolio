"use client";

import { useEffect, useRef, useState } from "react";
import type { Project as ProjectData } from "@/app/data/projects";
import Link from "next/link";

export type ProjectMobileProps = {
  projectProp: ProjectData;
};

export default function ProjectMobile({ projectProp }: ProjectMobileProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isActive, setIsActive] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const videos = () => Array.from(container.querySelectorAll("video"));
    let active = false;

    const observer = new IntersectionObserver(
      ([entry]) => {
        active = entry.isIntersecting;
        setIsActive(entry.isIntersecting);
        videos().forEach((video) => {
          if (entry.isIntersecting) {
            // Si play() falla (p. ej. el video aún no tiene datos), reintentamos
            // cuando pueda reproducirse, en vez de dejarlo en negro.
            video.play().catch(() => {
              video.addEventListener(
                "canplay",
                () => {
                  if (!active || !video.paused) return;
                  video.play().catch(() => {});
                },
                { once: true },
              );
            });
          } else {
            video.pause();
          }
        });
      },
      { rootMargin: "-50% 0px -50% 0px", threshold: 0 },
    );

    observer.observe(container);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={containerRef} className="border-t-1 pt-8 pb-8">
      <div className="flex justify-between items-center">
        <h2>{projectProp.title.toUpperCase()}</h2>
        <Link href={projectProp.url} target="_blank" rel="noopener noreferrer">
          <span className="text-2xl">&#8594;</span>
        </Link>
      </div>
      <div className="h-150 pt-5 pb-5 w-full flex overflow-x-scroll gap-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {(projectProp.mobileVideos ?? projectProp.videos)?.map((v) => (
            <video
              key={v}
              src={v}
              loop
              muted
              playsInline
              preload="metadata"
              className={`transition-[filter] duration-500 ${isActive ? "brightness-100" : "brightness-50"}`}
            ></video>
          ))}
      </div>
    </div>
  );
}
