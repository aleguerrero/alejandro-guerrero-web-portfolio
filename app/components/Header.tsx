"use client";

import { useState } from "react";

interface HeaderProps {
  visible: boolean;
  aboutOpen: boolean;
  onAboutOpen: () => void;
  onAboutClose: () => void;
}

const RED = "#ff1a1a";

export default function Header({ visible, aboutOpen, onAboutOpen, onAboutClose }: HeaderProps) {
  const [nameLeaving, setNameLeaving] = useState(false);
  const [aboutLeaving, setAboutLeaving] = useState(false);

  return (
    <header
      className="fixed top-0 left-0 right-0 flex items-center justify-between"
      style={{
        padding: "2rem 4rem",
        zIndex: 50,
        opacity: visible ? 1 : 0,
        pointerEvents: visible ? "all" : "none",
        transition: "opacity 0.6s ease",
      }}
    >
      {/* Name — red on main, white+hover-red on about */}
      <span
        className={aboutOpen ? `link-anim${nameLeaving ? " leaving" : ""}` : ""}
        onMouseLeave={() => {
          if (aboutOpen) {
            setNameLeaving(true);
            setTimeout(() => setNameLeaving(false), 380);
          }
        }}
        onClick={aboutOpen ? onAboutClose : undefined}
        style={{
          fontSize: "clamp(13px, 1.4vw, 18px)",
          fontWeight: 600,
          letterSpacing: "0.18em",
          textTransform: "uppercase",
          color: aboutOpen ? "#fff" : RED,
          transition: "color 0.4s ease",
          cursor: aboutOpen ? "pointer" : "default",
          paddingBottom: aboutOpen ? 2 : 0,
        }}
      >
        Alejandro Guerrero
      </span>

      {/* About button */}
      <button
        onClick={aboutOpen ? onAboutClose : onAboutOpen}
        onMouseLeave={() => {
          setAboutLeaving(true);
          setTimeout(() => setAboutLeaving(false), 380);
        }}
        className={`link-anim${aboutLeaving ? " leaving" : ""}`}
        style={{
          fontSize: 13,
          fontWeight: 400,
          letterSpacing: "0.12em",
          textTransform: "uppercase",
          color: aboutOpen ? RED : "#fff",
          background: "none",
          border: "none",
          cursor: "pointer",
          transition: "color 0.4s ease",
        }}
      >
        About
      </button>
    </header>
  );
}
