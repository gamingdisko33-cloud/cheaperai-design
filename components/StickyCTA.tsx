"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";

// Appears after the user scrolls past 720px (≈ end of hero) and is
// dismissible. Single CTA so it never competes with the in-page action.

const KEY = "cheaperai-sticky-dismissed";

export default function StickyCTA() {
  const reduce = useReducedMotion();
  const [visible, setVisible] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    if (sessionStorage.getItem(KEY) === "1") {
      setDismissed(true);
      return;
    }
    const onScroll = () => setVisible(window.scrollY > 720);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const dismiss = () => {
    sessionStorage.setItem(KEY, "1");
    setDismissed(true);
  };

  return (
    <AnimatePresence>
      {visible && !dismissed && (
        <motion.div
          initial={reduce ? { opacity: 1 } : { y: 64, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 64, opacity: 0 }}
          transition={{ duration: 0.35, ease: [0.2, 0.65, 0.3, 1] }}
          className="fixed inset-x-3 bottom-3 z-40 mx-auto max-w-[680px]"
          role="region"
          aria-label="Get started bar"
        >
          <div className="flex items-center justify-between gap-3 rounded-full border border-ink bg-paper px-4 py-2 shadow-[0_6px_30px_-12px_rgba(0,0,0,0.18)]">
            <div className="flex items-center gap-3 min-w-0">
              <span className="hidden sm:inline-block h-1.5 w-1.5 rounded-full bg-accent animate-pulse" />
              <p className="truncate text-[13px] text-ink">
                <span className="text-ink-3">Limited spots:</span> burn our investors&apos; money before they wise up.
              </p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <a href="#signup" className="btn !py-1.5 !px-3 !text-[12px]">
                save your wallet
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <button
                onClick={dismiss}
                aria-label="Dismiss"
                className="h-7 w-7 inline-flex items-center justify-center rounded-full text-ink-3 hover:text-ink hover:bg-bone transition-colors"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
