import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Reveal from "./Reveal";
import VolumeHead from "./VolumeHead";
import ProductCard from "./ProductCard";
import { getFeatured, PACK_STATS } from "@/lib/products";

// Volume VI — Developer perks.
// Featured cards on the landing page. Full grid lives at /products.
//
// Framing: we have idle server capacity from partner commitments. Rather than
// burn it, we surface it as a redeemable pack alongside any cheaperai weekly plan.

export default function VolumeVIPerks() {
  const featured = getFeatured();

  return (
    <section className="py-24 sm:py-28 bg-bone" id="vol-vi">
      <div className="container-edit">
        <Reveal>
          <VolumeHead
            numeral="VI"
            title="The developer perk pack"
            aside={<span className="kicker">free with any weekly plan</span>}
          />
        </Reveal>

        <Reveal delay={0.05}>
          <p className="lede mt-10 max-w-[56ch]">
            We bought too much server. So did our partners. Instead of
            wasting it, we&apos;re giving developers a pack of{" "}
            {PACK_STATS.count} tools you&apos;d normally pay full price for
            — servers, domains, hosting, even the AI code editor —
            at about half off.
          </p>
        </Reveal>

        {/* Pack totals */}
        <Reveal delay={0.1}>
          <div className="mt-10 grid grid-cols-2 md:grid-cols-4 border-t-2 border-ink">
            <div className="p-5 border-r border-b border-rule">
              <p className="kicker">all this is worth</p>
              <p className="serif-display text-[2.2rem] leading-none mt-2 tnum line-through text-ink-3">
                ${PACK_STATS.retailTotal}
              </p>
            </div>
            <div className="p-5 border-r border-b border-rule bg-[color:var(--accent-soft)]/25">
              <p className="kicker">your price</p>
              <p className="serif-display text-[2.6rem] leading-none mt-2 tnum text-accent font-bold">
                ${PACK_STATS.ourTotal}
              </p>
            </div>
            <div className="p-5 border-r border-b border-rule">
              <p className="kicker">you save</p>
              <p className="serif-display text-[2.2rem] leading-none mt-2 tnum text-ink font-semibold">
                {Math.round(
                  ((PACK_STATS.retailTotal - PACK_STATS.ourTotal) /
                    PACK_STATS.retailTotal) *
                    100
                )}
                %
              </p>
            </div>
            <div className="p-5 border-b border-rule">
              <p className="kicker">who can claim it</p>
              <p className="mt-2 text-[13px] leading-snug text-ink-2">
                Anyone with a cheaperai plan. Verify your account once,
                claim each perk.
              </p>
            </div>
          </div>
        </Reveal>

        {/* Featured 4 */}
        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-0 border-t border-l border-rule">
          {featured.map((p, i) => (
            <Reveal key={p.id} delay={0.12 + i * 0.05}>
              <div className="border-r border-b border-rule h-full">
                <ProductCard p={p} compact />
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.3}>
          <div className="mt-10 flex flex-wrap items-center justify-between gap-4">
            <p className="text-[14px] text-ink-2 max-w-[52ch]">
              Each perk is a one-time claim. When seats run out the perk
              disappears — we don&apos;t pretend it&apos;s still available.
            </p>
            <Link href="/products" className="btn">
              see all {PACK_STATS.count} perks
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
