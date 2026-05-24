"use client";

// ImageCarousel — Gemini-style single-image carousel with dot pagination.
// Used on the "image to video" plate. We have a single source asset
// (public/media/image-to-video.png) and slice it into N viewports using
// CSS background-position, simulating a carousel of frames until real
// renders land.

import { useEffect, useState } from "react";

type Slide = {
  // Either a full image path OR a position in a sprite (0..1 horizontal offset).
  src?: string;
  spritePos?: number;
  // Optional CSS filter to simulate variation when reusing a single asset.
  filter?: string;
  // Optional transform (e.g. "scale(1.05)") for subtle zoom variants.
  transform?: string;
  caption: string;
};

export default function ImageCarousel({
  spriteSrc,
  slides,
  aspect = "16/9",
  badge,
  caption,
  interval = 3200,
}: {
  spriteSrc?: string;     // image used when slide.spritePos is set
  slides: Slide[];
  aspect?: string;
  badge?: string;
  caption?: string;
  interval?: number;
}) {
  const [idx, setIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || slides.length <= 1) return;
    const id = setInterval(() => {
      setIdx((i) => (i + 1) % slides.length);
    }, interval);
    return () => clearInterval(id);
  }, [paused, slides.length, interval]);

  const active = slides[idx];

  return (
    <figure
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div
        className="relative border border-rule-strong bg-surface overflow-hidden"
        style={{ aspectRatio: aspect }}
      >
        {/* Slides */}
        {slides.map((s, i) => {
          const isActive = i === idx;
          const useSprite = s.spritePos !== undefined && spriteSrc;
          return (
            <div
              key={i}
              className={[
                "absolute inset-0 transition-opacity duration-700 ease-out",
                isActive ? "opacity-100" : "opacity-0",
              ].join(" ")}
              aria-hidden={!isActive}
              style={
                useSprite
                  ? {
                      backgroundImage: `url(${spriteSrc})`,
                      backgroundSize: "contain",
                      backgroundRepeat: "no-repeat",
                      backgroundColor: "var(--ink)",
                      backgroundPosition: `${(s.spritePos ?? 0) * 100}% center`,
                      filter: s.filter,
                      transform: s.transform,
                    }
                  : s.src
                  ? {
                      backgroundImage: `url(${s.src})`,
                      backgroundSize: "contain",
                      backgroundRepeat: "no-repeat",
                      backgroundColor: "var(--ink)",
                      backgroundPosition: "center",
                      filter: s.filter,
                      transform: s.transform,
                    }
                  : undefined
              }
            />
          );
        })}

        {/* Frame caption — Gemini-style bottom-left chip */}
        <div className="absolute left-3 bottom-3 right-3 flex items-end justify-between gap-3">
          <span
            key={idx}
            className="font-mono text-[10.5px] tracking-[0.18em] uppercase text-paper bg-ink/80 backdrop-blur-sm px-2.5 py-1.5 rounded max-w-[70%] leading-tight"
          >
            {active.caption}
          </span>
          <span className="font-mono text-[10.5px] tracking-[0.18em] uppercase text-paper bg-ink/70 backdrop-blur-sm px-2 py-1 rounded tnum">
            {idx + 1}/{slides.length}
          </span>
        </div>

        {badge && (
          <span className="absolute top-3 left-3 font-mono text-[10px] tracking-[0.18em] uppercase text-paper bg-ink/80 backdrop-blur-sm px-2 py-1 rounded">
            {badge}
          </span>
        )}
      </div>

      {/* Pagination dots */}
      <div className="mt-3 flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          {slides.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setIdx(i)}
              aria-label={`slide ${i + 1}`}
              className={[
                "h-1.5 rounded-full transition-all",
                i === idx
                  ? "w-6 bg-ink"
                  : "w-1.5 bg-rule-strong hover:bg-ink-3",
              ].join(" ")}
            />
          ))}
        </div>
        {caption && <figcaption className="marginalia">{caption}</figcaption>}
      </div>
    </figure>
  );
}
