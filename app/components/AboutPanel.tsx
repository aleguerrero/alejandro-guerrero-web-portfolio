"use client";

import { useState } from "react";
import { about } from "../data/projects";

interface AboutPanelProps {
  open: boolean;
}

function AnimLink({
  href,
  children,
  target,
}: {
  href: string;
  children: React.ReactNode;
  target?: string;
}) {
  const [leaving, setLeaving] = useState(false);

  return (
    <a
      href={href}
      target={target}
      rel={target === "_blank" ? "noopener noreferrer" : undefined}
      className={`link-anim${leaving ? " leaving" : ""}`}
      onMouseLeave={() => {
        setLeaving(true);
        setTimeout(() => setLeaving(false), 380);
      }}
      style={{
        fontSize: 14,
        letterSpacing: "0.08em",
        display: "inline-flex",
        alignItems: "center",
        gap: 8,
      }}
    >
      {children}
    </a>
  );
}

export default function AboutPanel({ open }: AboutPanelProps) {
  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 30,
        background: "#000",
        display: "flex",
        flexDirection: "column",
        padding: "2rem 4rem",
        paddingTop: "8rem",
        opacity: open ? 1 : 0,
        pointerEvents: open ? "all" : "none",
        transition: "opacity 0.5s ease",
      }}
      id="about-panel-inner"
    >
      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          maxWidth: 600,
        }}
      >
        <div
          style={{
            fontSize: "clamp(28px, 5vw, 72px)",
            fontWeight: 600,
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            marginBottom: "2.5rem",
            lineHeight: 1.1,
          }}
        >
          {about.name.split(" ").map((word, i) => (
            <span key={i} style={{ display: "block" }}>{word}</span>
          ))}
        </div>

        <p
          style={{
            fontSize: 15,
            lineHeight: 1.75,
            color: "rgba(255,255,255,0.72)",
            marginBottom: "2rem",
            fontWeight: 300,
          }}
        >
          {about.bio}
        </p>

        <div style={{ marginBottom: "1.2rem" }}>
          <AnimLink href={`mailto:${about.email}`}>
            {about.email}
          </AnimLink>
        </div>

        <div>
          <AnimLink href={about.instagram.url} target="_blank">
            <svg
              width={18} height={18}
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.5}
              strokeLinecap="round"
              strokeLinejoin="round"
              style={{ flexShrink: 0 }}
            >
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
              <circle cx="12" cy="12" r="4" />
              <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
            </svg>
            {about.instagram.handle}
          </AnimLink>
        </div>
      </div>
    </div>
  );
}
