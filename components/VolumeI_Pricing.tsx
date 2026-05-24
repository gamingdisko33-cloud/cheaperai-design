"use client";

import { useState } from "react";
import { ArrowUpRight, Check, Minus } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Reveal from "./Reveal";
import VolumeHead from "./VolumeHead";

type Plan = {
  id: string;
  title: string;
  models: number;
  blurb: string;
  daily: { price: string; credits: string };
  weekly: { price: string; credits: string };
};

const PLANS: Plan[] = [
  { id: "text",     title: "Text",     models: 179, blurb: "Cheaper chat models — Llama, Mistral, DeepSeek and others.",        daily: { price: "$2",  credits: "5M credits"   }, weekly: { price: "$4",   credits: "30M credits"  } },
  { id: "vision",   title: "Vision",   models: 287, blurb: "Models that can read images, not just text.",                       daily: { price: "$3",  credits: "5M credits"   }, weekly: { price: "$8",   credits: "30M credits"  } },
  { id: "pro",      title: "Pro",      models: 315, blurb: "The everyday workhorse models — Claude 3.5, GPT-4o, Gemini Pro.",   daily: { price: "$5",  credits: "6M credits"   }, weekly: { price: "$16",  credits: "40M credits"  } },
  { id: "frontier", title: "Frontier", models: 28,  blurb: "The smartest, slowest thinkers — o1, Opus 4, Gemini 2.5.",          daily: { price: "$10", credits: "35M credits"  }, weekly: { price: "$50",  credits: "180M credits" } },
  { id: "ultra",    title: "Ultra",    models: 7,   blurb: "The biggest models, full speed. Nothing held back.",                daily: { price: "$20", credits: "70M credits"  }, weekly: { price: "$100", credits: "350M credits" } },
  { id: "image",    title: "Image",    models: 6,   blurb: "Make pictures from text — Nano Banana, FLUX, GPT-Image, Seedream.", daily: { price: "$1",  credits: "5M credits"   }, weekly: { price: "$6",   credits: "35M credits"  } },
  { id: "video",    title: "Video",    models: 13,  blurb: "Make videos from text or images — Seedance, Veo, Kling, Sora.",     daily: { price: "$5",  credits: "20M credits"  }, weekly: { price: "$25",  credits: "120M credits" } },
  { id: "audio",    title: "Audio",    models: 2,   blurb: "Voice in, voice out — GPT Audio and Audio Mini.",                   daily: { price: "$1",  credits: "8M credits"   }, weekly: { price: "$5",   credits: "48M credits"  } },
];

type FRow = { feat: string; vals: (boolean | "partial" | string | number)[] };
const MATRIX_PLANS = ["Text", "Vision", "Pro", "Frontier", "Ultra", "Image", "Video", "Audio"];
const MATRIX_ROWS: FRow[] = [
  { feat: "Model count",      vals: [179, 287, 315, 28, 7, 6, 13, 2] },
  { feat: "Vision input",     vals: [false, true, true, true, true, false, false, false] },
  { feat: "Function calling", vals: [true, true, true, true, true, false, false, false] },
  { feat: "Streaming",        vals: [true, true, true, true, true, false, false, true] },
  { feat: "Frontier models",  vals: [false, false, "partial", true, true, false, false, false] },
  { feat: "Image generation", vals: [false, false, false, false, false, true, false, false] },
  { feat: "Video generation", vals: [false, false, false, false, false, false, true, false] },
];

function Cell({ v }: { v: FRow["vals"][number] }) {
  if (v === true)
    return <Check className="h-3.5 w-3.5 text-ink inline" aria-label="yes" />;
  if (v === false)
    return <Minus className="h-3.5 w-3.5 text-ink-4 inline" aria-label="no" />;
  if (v === "partial")
    return <span className="font-mono text-[10.5px] text-accent">partial</span>;
  return <span className="num">{v}</span>;
}

export default function VolumeIPricing() {
  const [billing, setBilling] = useState<"daily" | "weekly">("weekly");

  return (
    <section className="py-24 sm:py-28" id="vol-ii">
      <div className="container-edit">
        <Reveal>
          <VolumeHead
            numeral="II"
            title="Pick a plan"
            aside={
              <div className="inline-flex border border-ink rounded-full p-0.5 relative bg-paper">
                {(["daily", "weekly"] as const).map((b) => (
                  <button
                    key={b}
                    onClick={() => setBilling(b)}
                    className="relative font-mono text-[11px] tracking-tight px-3 py-1 rounded-full z-10 transition-colors"
                    style={{
                      color: billing === b ? "var(--paper)" : "var(--ink)",
                    }}
                  >
                    {billing === b && (
                      <motion.span
                        layoutId="bill-pill"
                        className="absolute inset-0 rounded-full bg-ink z-[-1]"
                        transition={{ type: "spring", stiffness: 320, damping: 32 }}
                      />
                    )}
                    {b}
                  </button>
                ))}
              </div>
            }
          />
        </Reveal>

        {/* Editorial lede paragraph — drop cap */}
        <Reveal delay={0.05}>
          <p className="dropcap mt-8 mb-12 max-w-[58ch] text-[15px] leading-[1.7] text-ink-2">
            cheaperai buys AI in bulk for thousands of developers at once.
            Bulk means cheaper. We pass that saving straight back to you —
            a flat <span className="text-ink font-semibold">40% of what
            you&apos;d pay the provider</span> on every plan. Here are all
            eight of them.
          </p>
        </Reveal>

        {/* Plans as a data spread */}
        <Reveal delay={0.1}>
          <div className="border-t border-ink">
            {PLANS.map((p) => (
              <div
                key={p.id}
                className="grid grid-cols-12 gap-x-6 gap-y-2 py-6 border-b border-rule hover:bg-bone transition-colors"
              >
                <div className="col-span-12 sm:col-span-3">
                  <p className="h-section text-ink">{p.title}</p>
                  <p className="kicker mt-1">{p.models} models</p>
                </div>
                <div className="col-span-12 sm:col-span-5">
                  <p className="text-[14px] leading-relaxed text-ink-2 max-w-[40ch]">
                    {p.blurb}
                  </p>
                </div>
                <div className="col-span-6 sm:col-span-2">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={billing}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.18 }}
                    >
                      <p className="serif-display text-[2.6rem] leading-none text-accent font-bold tnum">
                        {p[billing].price}
                      </p>
                      <p className="kicker mt-1">
                        per {billing === "daily" ? "day" : "week"}
                      </p>
                    </motion.div>
                  </AnimatePresence>
                </div>
                <div className="col-span-6 sm:col-span-2 text-right">
                  <p className="font-mono text-[12px] text-ink-2 tnum">
                    {p[billing].credits}
                  </p>
                  <a
                    href={`#start-${p.id}`}
                    className="mt-3 inline-block text-[12px] link"
                  >
                    start &rarr;
                  </a>
                </div>
              </div>
            ))}
          </div>
        </Reveal>

        {/* Feature matrix as a data table */}
        <Reveal delay={0.15}>
          <div className="mt-16">
            <div className="flex items-baseline justify-between mb-4">
              <p className="kicker">feature matrix</p>
              <p className="kicker">all tiers</p>
            </div>
            <div className="overflow-x-auto -mx-6 sm:mx-0">
              <table className="tbl min-w-[760px] mx-6 sm:mx-0">
                <thead>
                  <tr>
                    <th className="w-[200px]">Feature</th>
                    {MATRIX_PLANS.map((p) => (
                      <th key={p} className="text-center">
                        {p}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {MATRIX_ROWS.map((r) => (
                    <tr key={r.feat}>
                      <td className="text-[13px] text-ink-2">{r.feat}</td>
                      {r.vals.map((v, i) => (
                        <td key={i} className="text-center">
                          <Cell v={v} />
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </Reveal>

        {/* Risk-reversal + repeated CTA */}
        <Reveal delay={0.15}>
          <div className="mt-10 grid md:grid-cols-3 gap-6 border-t border-ink pt-6">
            <div>
              <p className="kicker mb-2">no contract</p>
              <p className="text-[13px] text-ink-2 leading-relaxed">
                Daily plans end after 24 hours. Weekly plans after 7 days.
                Nothing renews on its own.
              </p>
            </div>
            <div>
              <p className="kicker mb-2">no card needed</p>
              <p className="text-[13px] text-ink-2 leading-relaxed">
                Grab a key, kick the tyres. Add a card only when you&apos;re
                ready to pick a plan.
              </p>
            </div>
            <div className="md:text-right">
              <p className="kicker mb-2 md:invisible">cta</p>
              <a href="#signup" className="btn">
                start saving 60%
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
