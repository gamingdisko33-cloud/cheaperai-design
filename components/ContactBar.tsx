// ContactBar — the universal "DM us to claim" row.
// We hand every perk over by hand on Telegram or X. Keeps it limited and
// makes sure each dev is real.

import { Send, Twitter } from "lucide-react";
import { CONTACT } from "@/lib/contact";

type Size = "sm" | "md";

export default function ContactBar({
  size = "md",
  label = "DM to claim",
  className,
}: {
  size?: Size;
  label?: string;
  className?: string;
}) {
  const isSm = size === "sm";
  const text = isSm ? "text-[11px]" : "text-[12.5px]";
  const pad = isSm ? "px-2.5 py-1" : "px-3 py-1.5";
  const iconSize = isSm ? "h-3 w-3" : "h-3.5 w-3.5";

  return (
    <div className={["flex items-center gap-1.5", className].filter(Boolean).join(" ")}>
      <span
        className={[
          "font-mono tracking-kicker uppercase text-ink-3",
          isSm ? "text-[10px]" : "text-[10.5px]",
        ].join(" ")}
      >
        {label}
      </span>
      <a
        href={CONTACT.telegram.url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Telegram · ${CONTACT.telegram.handle}`}
        className={[
          "inline-flex items-center gap-1 rounded-full border border-rule-strong",
          "hover:border-ink hover:bg-ink hover:text-paper transition-colors",
          "font-mono tracking-kicker uppercase text-ink",
          text,
          pad,
        ].join(" ")}
      >
        <Send className={iconSize} />
        telegram
      </a>
      <a
        href={CONTACT.x.url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`X · ${CONTACT.x.handle}`}
        className={[
          "inline-flex items-center gap-1 rounded-full border border-rule-strong",
          "hover:border-ink hover:bg-ink hover:text-paper transition-colors",
          "font-mono tracking-kicker uppercase text-ink",
          text,
          pad,
        ].join(" ")}
      >
        <Twitter className={iconSize} />
        x
      </a>
    </div>
  );
}
