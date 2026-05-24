"use client";

import { useEffect, useRef, useState } from "react";

// CountUp — animates an integer from 0 to `to` once the element scrolls
// into view. Uses a native IntersectionObserver with a forgiving
// threshold so it fires reliably on mobile, where the parent Reveal's
// own viewport margin used to swallow the trigger and leave the counter
// stuck at 0.
//
// Safety net: if IO doesn't fire within 800ms after mount (e.g. SSR
// hydration race, no-IO browsers), we just paint the final number.
export default function CountUp({
  to,
  duration = 1.4,
  className,
}: {
  to: number;
  duration?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const [shown, setShown] = useState(false);
  const [n, setN] = useState(0);

  // Respect prefers-reduced-motion at runtime.
  const reduce =
    typeof window !== "undefined" &&
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Trigger when in view OR after a short safety timeout.
  useEffect(() => {
    if (shown) return;
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setShown(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setShown(true);
            io.disconnect();
            break;
          }
        }
      },
      { threshold: 0.05, rootMargin: "0px 0px -10% 0px" }
    );
    io.observe(el);

    // Belt-and-braces: if for some reason we never get an intersection
    // (e.g. element already in view at mount but IO callback delayed),
    // ensure the number paints.
    const safety = window.setTimeout(() => setShown(true), 1200);

    return () => {
      io.disconnect();
      window.clearTimeout(safety);
    };
  }, [shown]);

  // Run the count-up animation once shown.
  useEffect(() => {
    if (!shown) return;
    if (reduce) {
      setN(to);
      return;
    }
    let raf = 0;
    const start = performance.now();
    const ease = (t: number) => 1 - Math.pow(1 - t, 3);
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / (duration * 1000));
      setN(Math.round(to * ease(p)));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [shown, to, duration, reduce]);

  return (
    <span ref={ref} className={className}>
      {n.toLocaleString()}
    </span>
  );
}
