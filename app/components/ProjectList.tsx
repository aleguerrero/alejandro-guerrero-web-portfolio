"use client";

import { useState, useRef } from "react";
import { Project } from "../data/projects";

interface ProjectListProps {
  projects: Project[];
  onVideoChange: (src: string | null) => void;
}

const RED = "#ff1a1a";

export default function ProjectList({ projects, onVideoChange }: ProjectListProps) {
  // Desktop hover state
  const [hoveredId, setHoveredId] = useState<number | null>(null);
  const [leavingId, setLeavingId] = useState<number | null>(null);
  const leaveTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Mobile tap state
  const [tappedId, setTappedId] = useState<number | null>(null);

  function handleEnter(project: Project) {
    if (leaveTimer.current) clearTimeout(leaveTimer.current);
    setLeavingId(null);
    setHoveredId(project.id);
    onVideoChange(project.video);
  }

  function handleLeave(project: Project) {
    setLeavingId(project.id);
    setHoveredId(null);
    onVideoChange(null);
    leaveTimer.current = setTimeout(() => setLeavingId(null), 400);
  }

  function handleDesktopClick(e: React.MouseEvent, url: string) {
    e.preventDefault();
    window.open(url, "_blank", "noopener,noreferrer");
  }

  function handleTap(e: React.TouchEvent, project: Project) {
    e.preventDefault();
    if (tappedId === project.id) {
      // Second tap — navigate
      window.open(project.url, "_blank", "noopener,noreferrer");
    } else {
      // First tap — highlight
      setTappedId(project.id);
    }
  }

  const anyHovered = hoveredId !== null;

  return (
    <ul style={{ listStyle: "none" }}>
      {projects.map((project) => {
        const isHovered = hoveredId === project.id;
        const isLeaving = leavingId === project.id;
        const isTapped = tappedId === project.id;

        return (
          <li
            key={project.id}
            onMouseEnter={() => handleEnter(project)}
            onMouseLeave={() => handleLeave(project)}
            onTouchEnd={(e) => handleTap(e, project)}
            style={{
              padding: "0.7rem 0",
              opacity: anyHovered && !isHovered ? 0.3 : 1,
              transition: "opacity 0.3s ease",
              cursor: "pointer",
              width: "100%",
            }}
          >
            {/* Title */}
            <a
              href={project.url}
              onClick={(e) => handleDesktopClick(e, project.url)}
              className={`link-anim${isLeaving ? " leaving" : ""}`}
              style={{
                fontSize: "clamp(16px, 2vw, 28px)",
                fontWeight: 500,
                letterSpacing: "0.04em",
                textTransform: "uppercase",
                color: isHovered || isTapped ? RED : "#fff",
                display: "inline-block",
              }}
            >
              {project.title}
            </a>

            {/* Mobile video preview — shows below title when tapped */}
            {project.video && (
              <div
                style={{
                  overflow: "hidden",
                  maxHeight: isTapped ? "200px" : "0px",
                  opacity: isTapped ? 1 : 0,
                  transition: "max-height 0.45s ease, opacity 0.35s ease",
                  marginTop: isTapped ? "0.6rem" : 0,
                  // Only show on mobile via pointer check — desktop never taps
                  display: "block",
                }}
                className="mobile-preview"
              >
                <video
                  src={project.video}
                  autoPlay
                  muted
                  loop
                  playsInline
                  style={{
                    width: "100%",
                    maxHeight: "180px",
                    objectFit: "cover",
                    borderRadius: "4px",
                    display: "block",
                  }}
                />
              </div>
            )}
          </li>
        );
      })}
    </ul>
  );
}
