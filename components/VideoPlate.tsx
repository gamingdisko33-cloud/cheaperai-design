"use client";

// VideoPlate — replaces MediaFrame for the Seedance volume.
// Renders a <video> element pointing at /media/<src>. If the file isn't
// present yet (i.e. during beta) the animated CSS fallback shows in its
// place — but the label reads as an intentional "demo loop" rather than
// "awaiting render". Drop real MP4s into public/media/ to replace.

import { useState } from "react";

export default function VideoPlate({
  src,
  aspect = "16/9",
  caption,
  tone = "ink",
  badge,
}: {
  src: string; // e.g. "seedance-pro.mp4" — resolves to /media/seedance-pro.mp4
  aspect?: string;
  caption?: string;
  tone?: "ink" | "accent" | "cobalt" | "moss";
  badge?: string;
}) {
  const [failed, setFailed] = useState(false);
  const fill = {
    ink: "var(--ink)",
    accent: "var(--accent)",
    cobalt: "var(--cobalt)",
    moss: "var(--moss)",
  }[tone];

  return (
    <figure>
      <div
        className="relative border border-rule-strong bg-surface overflow-hidden"
        style={{ aspectRatio: aspect }}
      >
        {!failed && (
          <video
            className="absolute inset-0 h-full w-full object-cover"
            src={src.startsWith("http") ? src : `/media/${src}`}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            onError={() => setFailed(true)}
            aria-hidden="true"
          />
        )}

        {/* Animated fallback — runs underneath/until video loads. */}
        <div
          className="absolute inset-0 pointer-events-none"
          aria-hidden="true"
        >
          <svg
            viewBox="0 0 160 90"
            className="absolute inset-0 w-full h-full"
            preserveAspectRatio="xMidYMid slice"
          >
            <defs>
              <radialGradient id={`g-${src}`} cx="50%" cy="50%" r="60%">
                <stop offset="0%" stopColor={fill} stopOpacity="0.55" />
                <stop offset="60%" stopColor={fill} stopOpacity="0.10" />
                <stop offset="100%" stopColor={fill} stopOpacity="0" />
              </radialGradient>
              <pattern id={`grid-${src}`} width="8" height="8" patternUnits="userSpaceOnUse">
                <path d="M 8 0 L 0 0 0 8" fill="none" stroke="var(--rule)" strokeWidth="0.3" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill={`url(#grid-${src})`} />
            <circle cx="80" cy="45" r="34" fill={`url(#g-${src})`}>
              <animate
                attributeName="r"
                values="28;36;28"
                dur="6s"
                repeatCount="indefinite"
              />
              <animate
                attributeName="cx"
                values="76;84;76"
                dur="9s"
                repeatCount="indefinite"
              />
            </circle>
            <circle cx="80" cy="45" r="6" fill={fill} opacity="0.85" />
          </svg>
        </div>

        {badge && (
          <span className="absolute top-3 left-3 font-mono text-[10px] tracking-[0.18em] uppercase text-paper bg-ink/80 backdrop-blur-sm px-2 py-1 rounded">
            {badge}
          </span>
        )}

        <span className="absolute bottom-3 right-3 font-mono text-[10px] tracking-[0.18em] uppercase text-paper bg-ink/70 backdrop-blur-sm px-2 py-1 rounded tnum">
          demo loop · {aspect}
        </span>
      </div>
      {caption && <figcaption className="mt-3 marginalia">{caption}</figcaption>}
    </figure>
  );
}
