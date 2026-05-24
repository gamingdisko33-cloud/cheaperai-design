"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Search, Send, Twitter } from "lucide-react";
import Masthead from "@/components/Masthead";
import Footer from "@/components/Footer";
import BrandStamp from "@/components/BrandStamp";
import Reveal from "@/components/Reveal";
import ProductCard from "@/components/ProductCard";
import { CATEGORIES, PRODUCTS, PACK_STATS, Category } from "@/lib/products";
import { CONTACT } from "@/lib/contact";

type Filter = Category | "all";

export default function ProductsPage() {
  const [filter, setFilter] = useState<Filter>("all");
  const [query, setQuery] = useState("");

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PRODUCTS.filter((p) => {
      const matchesCat = filter === "all" || p.category === filter;
      const matchesQ =
        !q ||
        p.vendor.toLowerCase().includes(q) ||
        p.title.toLowerCase().includes(q) ||
        p.about.toLowerCase().includes(q);
      return matchesCat && matchesQ;
    });
  }, [filter, query]);

  const savings = PACK_STATS.retailTotal - PACK_STATS.ourTotal;
  const pct = Math.round((savings / PACK_STATS.retailTotal) * 100);

  return (
    <>
      <Masthead />
      <main>
        {/* Hero */}
        <section className="border-b border-rule">
          <div className="container-edit py-20 sm:py-24">
            <Reveal>
              <p className="kicker">the developer perk pack</p>
            </Reveal>
            <Reveal delay={0.05}>
              <h1 className="h-display mt-6 max-w-[18ch]">
                Tools you use, <em>at half price.</em>
              </h1>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="lede mt-8 max-w-[58ch]">
                We bought too much server. Our partners did too. Rather
                than waste it, we&apos;re giving it to developers — {" "}
                {PACK_STATS.count} tools you&apos;d normally pay for, at{" "}
                {pct}% off when you have any cheaperai plan.
              </p>
            </Reveal>

            <Reveal delay={0.15}>
              <div className="mt-10 grid grid-cols-2 md:grid-cols-4 border-t-2 border-ink">
                <div className="p-5 border-r border-b border-rule">
                  <p className="kicker">how many perks</p>
                  <p className="serif-display text-[2.4rem] leading-none mt-2 tnum">
                    {PACK_STATS.count}
                  </p>
                </div>
                <div className="p-5 border-r border-b border-rule">
                  <p className="kicker">they normally cost</p>
                  <p className="serif-display text-[2.4rem] leading-none mt-2 tnum line-through text-ink-3">
                    ${PACK_STATS.retailTotal}
                  </p>
                </div>
                <div className="p-5 border-r border-b border-rule bg-[color:var(--accent-soft)]/25">
                  <p className="kicker">your price</p>
                  <p className="serif-display text-[3rem] leading-none mt-2 tnum text-accent font-bold">
                    ${PACK_STATS.ourTotal}
                  </p>
                </div>
                <div className="p-5 border-b border-rule">
                  <p className="kicker">you save</p>
                  <p className="serif-display text-[2.4rem] leading-none mt-2 tnum text-ink font-semibold">
                    ${savings}
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="mt-10 flex flex-wrap items-center gap-4">
                <Link href="#perks" className="btn">
                  see all the perks
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
                <Link href="/#signup" className="btn-ghost">
                  sign up first
                </Link>
                <p className="marginalia max-w-[44ch]">
                  Every perk is hand-delivered. You DM us on Telegram or X
                  with the one you want — we send the code over once we
                  verify you&apos;re a real developer. Limited spots, no
                  fake countdowns.
                </p>
              </div>
            </Reveal>
          </div>
        </section>

        {/* How it works strip */}
        <section className="border-b border-rule bg-bone">
          <div className="container-edit py-16">
            <Reveal>
              <p className="kicker">three steps · hand-delivered</p>
            </Reveal>
            <div className="mt-8 grid md:grid-cols-3 gap-10">
              {[
                {
                  n: "01",
                  t: "Pick a cheaperai plan",
                  d: "Any daily or weekly plan works. Spots are limited while we're subsidising the difference.",
                },
                {
                  n: "02",
                  t: "DM us the perk you want",
                  d: "Message us on Telegram or X with the perk name and your cheaperai email. One human reads every message.",
                },
                {
                  n: "03",
                  t: "We send the code back",
                  d: "Usually the same day. Each perk is a one-time claim — when seats are gone, the perk drops off this page.",
                },
              ].map((step) => (
                <Reveal key={step.n} delay={0.05}>
                  <div className="border-t border-ink pt-4">
                    <p className="font-mono text-[11px] tracking-kicker uppercase text-ink-3">
                      {step.n}
                    </p>
                    <h3 className="h-section mt-3">{step.t}</h3>
                    <p className="mt-3 text-[13.5px] leading-relaxed text-ink-2 max-w-[36ch]">
                      {step.d}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Filter + search bar */}
        <section className="border-b border-rule sticky top-0 z-30 bg-paper/90 backdrop-blur">
          <div className="container-edit py-4 flex flex-wrap items-center gap-4 justify-between">
            <div className="flex flex-wrap items-center gap-1">
              {CATEGORIES.map((c) => {
                const active = filter === c.key;
                return (
                  <button
                    key={c.key}
                    type="button"
                    onClick={() => setFilter(c.key as Filter)}
                    className={[
                      "font-mono text-[10.5px] tracking-kicker uppercase",
                      "px-3 py-1.5 rounded-full border transition-colors",
                      active
                        ? "bg-ink text-paper border-ink"
                        : "border-rule-strong text-ink-2 hover:text-ink hover:border-ink",
                    ].join(" ")}
                  >
                    {c.label}
                  </button>
                );
              })}
            </div>

            <label className="inline-flex items-center gap-2 border border-rule-strong rounded-full px-3 py-1.5">
              <Search className="h-3.5 w-3.5 text-ink-3" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="search vendor"
                className="bg-transparent outline-none font-mono text-[11px] tracking-kicker uppercase placeholder:text-ink-4 w-[180px]"
              />
            </label>
          </div>
        </section>

        {/* Grid */}
        <section className="py-20" id="perks">
          <div className="container-edit">
            <div className="flex items-baseline justify-between border-b border-ink pb-4">
              <h2 className="h-volume">All the perks</h2>
              <p className="kicker">
                showing {visible.length} of {PRODUCTS.length}
              </p>
            </div>

            {visible.length === 0 ? (
              <div className="py-32 text-center">
                <p className="lede">Nothing matches what you searched for.</p>
                <button
                  onClick={() => {
                    setFilter("all");
                    setQuery("");
                  }}
                  className="btn-ghost mt-6"
                >
                  show everything again
                </button>
              </div>
            ) : (
              <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-0 border-t border-l border-rule">
                {visible.map((p, i) => (
                  <Reveal key={p.id} delay={Math.min(i * 0.03, 0.2)}>
                    <div className="border-r border-b border-rule h-full">
                      <ProductCard p={p} />
                    </div>
                  </Reveal>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Closing CTA — direct contact, no automation */}
        <section className="border-t border-ink" id="claim">
          <div className="container-edit py-20">
            <Reveal>
              <p className="kicker">want something from us?</p>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="h-volume mt-4 max-w-[20ch]">
                Send us a message. <em className="text-accent">We&apos;ll hand it over.</em>
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-6 text-[14.5px] leading-relaxed text-ink-2 max-w-[54ch]">
                Every perk on this page is limited and delivered by hand. DM
                us on Telegram or X with the perk you want — we check
                you&apos;re a real developer, then send the code over. No
                form, no waiting list, no automation.
              </p>
            </Reveal>

            <Reveal delay={0.15}>
              <div className="mt-10 grid sm:grid-cols-2 gap-0 border-t-2 border-ink border-l border-rule">
                <a
                  href={CONTACT.telegram.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group p-6 sm:p-8 border-r border-b border-rule bg-paper hover:bg-bone transition-colors flex items-start justify-between gap-6"
                >
                  <div>
                    <div className="flex items-center gap-3 text-ink">
                      <Send className="h-5 w-5 text-accent" />
                      <p className="kicker">telegram · fastest</p>
                    </div>
                    <p className="serif-display text-[2rem] leading-none mt-4 text-ink">
                      {CONTACT.telegram.handle}
                    </p>
                    <p className="mt-3 text-[13px] text-ink-2 max-w-[34ch]">
                      DM the perk name and your cheaperai email. Usually back
                      to you the same day.
                    </p>
                  </div>
                  <ArrowUpRight className="h-5 w-5 text-ink-3 group-hover:text-accent transition-colors shrink-0" />
                </a>
                <a
                  href={CONTACT.x.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group p-6 sm:p-8 border-r border-b border-rule bg-paper hover:bg-bone transition-colors flex items-start justify-between gap-6"
                >
                  <div>
                    <div className="flex items-center gap-3 text-ink">
                      <Twitter className="h-5 w-5 text-accent" />
                      <p className="kicker">x · public ping</p>
                    </div>
                    <p className="serif-display text-[2rem] leading-none mt-4 text-ink">
                      {CONTACT.x.short}
                    </p>
                    <p className="mt-3 text-[13px] text-ink-2 max-w-[34ch]">
                      Reply or DM with the perk you want. Same person on the
                      other side as Telegram.
                    </p>
                  </div>
                  <ArrowUpRight className="h-5 w-5 text-ink-3 group-hover:text-accent transition-colors shrink-0" />
                </a>
              </div>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="mt-10 flex flex-wrap items-center gap-4">
                <Link href="/#signup" className="btn">
                  save your wallet
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
                <Link href="/" className="btn-ghost">
                  back to the home page
                </Link>
                <p className="marginalia max-w-[40ch]">
                  Limited spots while we&apos;re burning investor money. When
                  the perk is gone, it&apos;s gone — no fake countdowns.
                </p>
              </div>
            </Reveal>
          </div>
        </section>
      </main>
      <Footer />
      <BrandStamp />
    </>
  );
}
