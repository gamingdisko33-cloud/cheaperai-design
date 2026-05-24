// Editorial brand mark — a single hairline rhombus inside a square.
// No gradients (Hallmark gate: re-drawn-chrome / gradient-slop).
export const Mark = ({ size = 18 }: { size?: number }) => (
  <svg
    viewBox="0 0 24 24"
    width={size}
    height={size}
    fill="none"
    stroke="currentColor"
    strokeWidth="1.2"
    aria-hidden="true"
  >
    <rect x="2.5" y="2.5" width="19" height="19" />
    <path d="M12 5l7 7-7 7-7-7z" />
  </svg>
);

export const Wordmark = ({ className = "" }: { className?: string }) => (
  <span className={`font-mono text-[12px] tracking-tight ${className}`}>
    cheaper<span className="text-ink-4">·</span>ai
  </span>
);
