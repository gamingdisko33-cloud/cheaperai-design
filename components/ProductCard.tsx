import { Product } from "@/lib/products";
import { VendorLogo } from "./VendorLogos";
import ContactBar from "./ContactBar";

const TONE_RULE: Record<Product["tone"], string> = {
  ink:    "border-ink",
  cobalt: "border-[color:var(--cobalt)]",
  moss:   "border-[color:var(--moss)]",
  accent: "border-[color:var(--accent)]",
};

const TONE_BG: Record<Product["tone"], string> = {
  ink:    "bg-[color:var(--ink)]",
  cobalt: "bg-[color:var(--cobalt)]",
  moss:   "bg-[color:var(--moss)]",
  accent: "bg-[color:var(--accent)]",
};

export default function ProductCard({
  p,
  compact = false,
}: {
  p: Product;
  compact?: boolean;
}) {
  return (
    <article
      className={[
        "group relative bg-surface border border-rule transition-colors h-full flex flex-col",
        "hover:border-ink",
        compact ? "p-5" : "p-6",
      ].join(" ")}
    >
      {/* top hairline tone bar */}
      <div className={`absolute inset-x-0 top-0 h-px ${TONE_RULE[p.tone]} border-t`} />

      {/* vendor row — REAL official logo */}
      <header className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="shrink-0">
            <VendorLogo id={p.vendorMark} size={compact ? 26 : 30} />
          </span>
          <div className="leading-tight">
            <p className="text-[14px] font-semibold text-ink">
              {p.vendor}
            </p>
            <p className="kicker mt-1">{p.category}</p>
          </div>
        </div>
        {/* savings badge — colored chip so it pops */}
        <span
          className={`font-mono text-[10.5px] tracking-kicker uppercase text-paper px-2 py-1 rounded-full ${TONE_BG[p.tone]}`}
        >
          {p.savings}
        </span>
      </header>

      {/* offer headline — plain wording */}
      <h3
        className={`serif-display mt-5 ${compact ? "text-[1.55rem]" : "text-[1.85rem]"} text-ink`}
      >
        {p.title}
      </h3>

      {/* about + offer */}
      {!compact && (
        <p className="mt-3 text-[13px] leading-relaxed text-ink-2 max-w-[42ch]">
          {p.about}
        </p>
      )}
      <p
        className={[
          "mt-3 text-[13.5px] leading-relaxed text-ink-2",
          compact ? "max-w-[36ch]" : "max-w-[42ch]",
        ].join(" ")}
      >
        {p.offer}
      </p>

      {/* spacer pushes price to bottom of equal-height cards */}
      <div className="flex-1" />

      {/* PRICE BLOCK — this is the hero. Big, bold, accent. */}
      <div className="mt-5 pt-4 border-t-2 border-ink">
        <div className="flex items-end justify-between gap-3">
          <div>
            <p className="kicker mb-1.5">your price</p>
            <p
              className={[
                "serif-display tnum text-accent font-bold leading-none",
                compact ? "text-[2.6rem]" : "text-[3.1rem]",
              ].join(" ")}
            >
              {p.our}
            </p>
          </div>
          <div className="text-right pb-1">
            <p className="kicker mb-1.5">normally</p>
            <p className="font-mono text-[14px] text-ink-3 line-through tnum">
              {p.retail}
            </p>
            <p className="font-mono text-[10.5px] tracking-kicker uppercase text-ink-3 mt-1">
              {p.duration}
            </p>
          </div>
        </div>
      </div>

      {/* claim row — every perk is hand-delivered, DM us */}
      <div className="mt-4 pt-3 border-t border-rule flex items-center justify-between gap-3 flex-wrap">
        <ContactBar size="sm" label="dm to claim" />
        {p.inventory && (
          <span className="marginalia">{p.inventory}</span>
        )}
      </div>
    </article>
  );
}
