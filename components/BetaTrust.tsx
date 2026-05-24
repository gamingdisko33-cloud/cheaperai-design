// Honest trust strip. No fake metrics — being open about being in beta
// is more believable than fabricated user counts.

import { ArrowUpRight } from "lucide-react";

const ITEMS = [
  {
    label: "Spots left",
    value: "Limited",
    detail: "We're subsidising the difference. When seats fill, prices reset.",
  },
  {
    label: "Models",
    value: "368",
    detail: "From 11 providers — all reachable with one key.",
  },
  {
    label: "Setup",
    value: "Two lines",
    detail: "Change the API URL and key — your code keeps working.",
  },
  {
    label: "Lock-in",
    value: "None",
    detail: "Daily plans end after 24 hours. Nothing auto-renews.",
  },
];

export default function BetaTrust() {
  return (
    <section className="border-y border-rule-strong bg-bone" aria-label="What you get">
      <div className="container-edit grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 lg:divide-x divide-rule">
        {ITEMS.map((it) => (
          <div key={it.label} className="py-6 px-1 sm:px-6 first:pl-0 last:pr-0">
            <p className="kicker mb-2">{it.label}</p>
            <p className="serif-display text-[1.8rem] leading-none tnum text-ink">
              {it.value}
            </p>
            <p className="mt-2 text-[12.5px] leading-relaxed text-ink-2 max-w-[28ch]">
              {it.detail}
            </p>
          </div>
        ))}
      </div>
      <div className="container-edit pb-6 -mt-2 flex items-center gap-2">
        <a
          href="#signup"
          className="inline-flex items-center gap-1.5 text-[12px] text-accent hover:underline"
        >
          grab a seat before they&apos;re gone
          <ArrowUpRight className="h-3 w-3" />
        </a>
        <span className="text-[12px] text-ink-3">
          · no credit card needed
        </span>
      </div>
    </section>
  );
}
