"use client";

import { useEffect, useState } from "react";

// Tiempo máximo de espera: si la conexión es lenta, mostramos la página igual.
const MAX_WAIT_MS = 10000;

export default function Loader() {
  const [done, setDone] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    // Solo esperamos los videos visibles (desktop o mobile, según la pantalla).
    const videos = Array.from(document.querySelectorAll("video")).filter(
      (v) => v.offsetParent !== null,
    );

    document.body.style.overflow = "hidden";
    let loaded = 0;
    const cleanups: (() => void)[] = [];
    let fadeTimer: ReturnType<typeof setTimeout>;

    let finished = false;
    const finish = () => {
      if (finished) return;
      finished = true;
      setDone(true);
      document.body.style.overflow = "";
      // Espera a que termine el fade-out para quitarlo del DOM.
      fadeTimer = setTimeout(() => setHidden(true), 700);
    };

    videos.forEach((video) => {
      // Ya tiene suficientes datos para reproducirse sin cortes.
      if (video.readyState >= HTMLMediaElement.HAVE_ENOUGH_DATA) {
        loaded++;
        return;
      }
      const onReady = () => {
        loaded++;
        if (loaded >= videos.length) finish();
      };
      video.addEventListener("canplaythrough", onReady, { once: true });
      video.addEventListener("error", onReady, { once: true });
      cleanups.push(() => {
        video.removeEventListener("canplaythrough", onReady);
        video.removeEventListener("error", onReady);
      });
      // Pedimos al navegador que descargue el video, no solo los metadatos.
      video.preload = "auto";
      video.load();
    });

    // Si ya estaban todos listos (p. ej. desde caché), terminamos en el próximo frame.
    const raf = requestAnimationFrame(() => {
      if (loaded >= videos.length) finish();
    });

    const timeout = setTimeout(finish, MAX_WAIT_MS);

    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(timeout);
      clearTimeout(fadeTimer);
      cleanups.forEach((c) => c());
      document.body.style.overflow = "";
    };
  }, []);

  if (hidden) return null;

  return (
    <div
      className={`fixed top-0 left-0 z-50 h-dvh w-screen flex items-center justify-center bg-black text-white transition-opacity duration-700 ${
        done ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
      <h1 className="animate-blink text-[red]">ALEJANDRO GUERRERO</h1>
    </div>
  );
}
