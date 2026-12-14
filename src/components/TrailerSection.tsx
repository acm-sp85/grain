"use client";

import { useEffect, useState } from "react";
import { SITE_LINKS } from "@/data/site";

export function TrailerSection() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <section
      id="trailer"
      className="relative isolate w-full min-h-[75vh] md:min-h-[85vh] bg-[#131d2b] flex items-center justify-center overflow-hidden"
    >
      {/* Muted Looping YouTube Background Embed */}
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        <iframe
          src={`https://www.youtube.com/embed/${SITE_LINKS.trailerYoutubeId}?autoplay=1&mute=1&loop=1&playlist=${SITE_LINKS.trailerYoutubeId}&controls=0&showinfo=0&rel=0&modestbranding=1&playsinline=1`}
          title="GRAIN Trailer Background"
          allow="autoplay; encrypted-media"
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[177.78vh] min-w-full h-[56.25vw] min-h-full border-0 opacity-75"
        />
        <div className="absolute inset-0 bg-black/35" />
      </div>

      {/* Centered Action */}
      <div className="relative z-20 px-6 py-24 text-center">
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="grain-btn"
        >
          WATCH TRAILER
        </button>
      </div>

      {/* Fullscreen Trailer Modal */}
      {open && (
        <div
          className="fixed inset-0 z-[100] bg-black/92 flex items-center justify-center p-4 md:p-10"
          role="dialog"
          aria-modal="true"
          aria-label="GRAIN Official Trailer"
          onClick={() => setOpen(false)}
        >
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close trailer"
            className="absolute top-6 right-6 text-white/80 hover:text-white text-3xl leading-none p-2 cursor-pointer"
          >
            &times;
          </button>
          <div
            className="w-full max-w-5xl aspect-video bg-black shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <iframe
              src={`https://www.youtube.com/embed/${SITE_LINKS.trailerYoutubeId}?autoplay=1&rel=0&modestbranding=1`}
              title="GRAIN — Official Trailer"
              allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
              allowFullScreen
              className="w-full h-full border-0"
            />
          </div>
          <a
            href={SITE_LINKS.trailerYoutube}
            target="_blank"
            rel="noopener noreferrer"
            className="absolute bottom-6 left-1/2 -translate-x-1/2 text-xs tracking-[0.2em] uppercase text-white/70 hover:text-white underline underline-offset-4"
          >
            Open on YouTube
          </a>
        </div>
      )}
    </section>
  );
}
