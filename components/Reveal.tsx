"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ReactNode } from "react";

// Editorial reveal — opacity-only by default (no Y-translate slop).
// Pass `y` if a small lift is desired for a specific element.
export default function Reveal({
  children,
  delay = 0,
  className,
  y = 0,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  y?: number;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      initial={reduce ? { opacity: 1 } : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.85, delay, ease: [0.2, 0.65, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
