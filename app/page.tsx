"use client";

import { useState, useEffect } from "react";
import { projects } from "./data/projects";
import Header from "./components/Header";
import BackgroundVideo from "./components/BackgroundVideo";
import ProjectList from "./components/ProjectList";
import AboutPanel from "./components/AboutPanel";

export default function Home() {
  const [loading, setLoading] = useState(true);
  const [siteVisible, setSiteVisible] = useState(false);
  const [headerVisible, setHeaderVisible] = useState(false);
  const [activeVideo, setActiveVideo] = useState<string | null>(null);
  const [aboutOpen, setAboutOpen] = useState(false);

  useEffect(() => {
    const duration = projects.length * 600 + 500;
    const timer = setTimeout(() => {
      setLoading(false);
      setSiteVisible(true);
      setTimeout(() => setHeaderVisible(true), 400);
    }, duration);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <BackgroundVideo src={activeVideo} />

      {/* Loader */}
      <div
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 40,
          background: "#000",
          paddingLeft: "10vw",
          display: "flex",
          alignItems: "center",
          opacity: loading ? 1 : 0,
          pointerEvents: loading ? "all" : "none",
          transition: "opacity 0.8s ease",
        }}
      >
        <span
          style={{
            fontSize: "clamp(48px, 10vw, 120px)",
            fontWeight: 700,
            color: "#ff1a1a",
            letterSpacing: "-0.02em",
            lineHeight: 1,
            animation: "ag-blink 1.1s ease-in-out infinite",
          }}
        >
          AG
        </span>
      </div>

      {/* Header — always on top */}
      <Header
        visible={headerVisible}
        aboutOpen={aboutOpen}
        onAboutOpen={() => setAboutOpen(true)}
        onAboutClose={() => setAboutOpen(false)}
      />

      {/* Main site */}
      <div
        style={{
          position: "relative",
          zIndex: 2,
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          opacity: siteVisible ? 1 : 0,
          transition: "opacity 0.8s ease",
        }}
      >
        <main
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            padding: "12rem 4rem 4rem",
          }}
        >
          <ProjectList projects={projects} onVideoChange={setActiveVideo} />
        </main>
      </div>

      {/* About panel — z-index below header */}
      <AboutPanel open={aboutOpen} />

      <style>{`
        @keyframes ag-blink {
          0%, 100% { opacity: 1; }
          50%       { opacity: 0.15; }
        }
      `}</style>
    </>
  );
}
