"use client";

// BrandStamp — the closing brand thump. Oversized wordmark, single-line
// slogan beneath. Lives below the footer so it&apos;s the last thing on
// the page: a parting shot, not a navigation block. Click the wordmark
// for a random color burst — pure delight, no purpose.

import { useEffect, useRef, useState } from "react";

// Curated vibrant palette — saturated enough to read on bone paper,
// varied enough that consecutive clicks always feel like a new shot.
const PALETTE = [
  "#FF5A2C", // accent orange
  "#1F4FFF", // electric blue
  "#0EBD6B", // emerald
  "#E91E63", // hot pink
  "#7C3AED", // purple
  "#0EA5E9", // sky
  "#F59E0B", // amber
  "#10B981", // teal
  "#EF4444", // red
  "#8B5CF6", // violet
  "#06B6D4", // cyan
  "#84CC16", // lime
  "#DB2777", // fuchsia
  "#0F172A", // ink
];

function nextColor(current: string | null) {
  if (PALETTE.length <= 1) return PALETTE[0];
  let pick = PALETTE[Math.floor(Math.random() * PALETTE.length)];
  // Avoid repeating the same color twice in a row.
  let guard = 0;
  while (pick === current && guard < 6) {
    pick = PALETTE[Math.floor(Math.random() * PALETTE.length)];
    guard++;
  }
  return pick;
}

export default function BrandStamp() {
  const ref = useRef<HTMLDivElement | null>(null);
  const [shown, setShown] = useState(false);
  const [color, setColor] = useState<string | null>(null);
  const [clicked, setClicked] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const roll = () => {
    setColor((c) => nextColor(c));
    setClicked(true);
  };

  return (
    <section
      ref={ref}
      aria-label="cheaperAI brand stamp"
      className="border-t border-ink bg-paper overflow-hidden"
    >
      <div className="container-edit py-20 sm:py-28">
        <div
          className={[
            "transition-all duration-1000 ease-out will-change-transform",
            shown ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6",
          ].join(" ")}
        >
          {/* Wordmark — fluid, takes the full row. Click to roll the colour. */}
          <h2
            role="button"
            tabIndex={0}
            aria-label="cheaperAI · click to change colour"
            title="click for a random colour"
            onClick={roll}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                roll();
              }
            }}
            className="serif-display font-bold leading-[0.85] tracking-tight cursor-pointer select-none outline-none focus-visible:underline underline-offset-[0.08em] decoration-[0.04em]"
            style={{
              fontSize: "clamp(4rem, 18vw, 18rem)",
              color: clicked && color ? color : "var(--ink)",
              transition: "color 320ms ease-out",
            }}
          >
            cheaper
            <em
              className="not-italic"
              style={{
                color: clicked && color
                  ? color
                  : "var(--accent)",
                transition: "color 320ms ease-out",
              }}
            >
              AI
            </em>
          </h2>

          {/* Slogan + meta line */}
          <div className="mt-8 flex flex-wrap items-end justify-between gap-6 border-t-2 border-ink pt-6">
            <p
              className="serif-display text-ink leading-tight max-w-[24ch]"
              style={{ fontSize: "clamp(1.5rem, 3.2vw, 2.6rem)" }}
            >
              Get <em className="text-accent">everything</em> cheaper.
            </p>
            <div className="flex flex-col items-start sm:items-end gap-2">
              <p className="font-mono text-[10.5px] tracking-kicker uppercase text-ink-3">
                AI models · servers · domains · dev tools
              </p>
              <p className="font-mono text-[10.5px] tracking-kicker uppercase text-ink-3">
                © cheaperai.tech · {new Date().getFullYear()}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
