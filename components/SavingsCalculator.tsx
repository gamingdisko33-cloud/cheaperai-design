"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";

// Calculator users see above the fold. They type their current AI bill,
// we show what they'd pay on cheaperai and how much they save.
// Plain math. No fake numbers.

const RATE = 0.4; // we charge 40% of what providers charge directly

function fmt(n: number) {
  return n.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
}

export default function SavingsCalculator() {
  const reduce = useReducedMotion();
  const [spend, setSpend] = useState(1000);

  const cheap = spend * RATE;
  const save = spend - cheap;
  const savePct = 60;

  return (
    <div className="border border-rule-strong rounded-2xl bg-surface p-6 sm:p-7 max-w-[520px]">
      <p className="kicker mb-4">how much could you save?</p>

      <label htmlFor="spend" className="block text-[14px] text-ink-2 mb-3">
        What you spend on AI models each month
      </label>

      <div className="flex items-baseline gap-2 border-b border-ink pb-2 mb-5">
        <span className="serif-display text-[2rem] leading-none text-ink">$</span>
        <input
          id="spend"
          type="number"
          inputMode="numeric"
          min={0}
          max={1000000}
          step={100}
          value={spend}
          onChange={(e) => setSpend(Math.max(0, Number(e.target.value) || 0))}
          className="serif-display text-[2.4rem] leading-none bg-transparent w-full focus:outline-none tnum text-ink"
          aria-label="Monthly spend in dollars"
        />
        <span className="font-mono text-[11px] text-ink-3 shrink-0">/ month</span>
      </div>

      {/* Quick presets */}
      <div className="flex flex-wrap gap-2 mb-6">
        {[500, 1000, 5000, 25000].map((v) => (
          <button
            key={v}
            type="button"
            onClick={() => setSpend(v)}
            className={`text-[11px] font-mono px-2.5 py-1 rounded-full border transition-colors ${
              spend === v
                ? "border-ink bg-ink text-paper"
                : "border-rule-strong text-ink-2 hover:border-ink hover:text-ink"
            }`}
          >
            ${v.toLocaleString()}
          </button>
        ))}
      </div>

      {/* The big payoff — "you save" gets the visual weight */}
      <div className="grid grid-cols-2 gap-4 border-t-2 border-ink pt-5">
        <div>
          <p className="kicker mb-2">on cheaperai</p>
          <motion.p
            key={cheap}
            initial={reduce ? false : { opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2 }}
            className="serif-display text-[2rem] leading-none tnum text-ink-2"
          >
            {fmt(cheap)}
          </motion.p>
          <p className="marginalia mt-1">same models · 24 h or 7 d plans</p>
        </div>
        <div className="text-right">
          <p className="kicker mb-2">you keep</p>
          <motion.p
            key={save}
            initial={reduce ? false : { opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2 }}
            className="serif-display text-[2.6rem] leading-none tnum text-accent font-bold"
          >
            {fmt(save)}
          </motion.p>
          <p className="marginalia mt-1 tnum">{savePct}% less · every month</p>
        </div>
      </div>

      <a
        href="#vol-ii"
        className="btn mt-6 w-full justify-center"
      >
        lock in this saving
        <ArrowUpRight className="h-4 w-4" />
      </a>
    </div>
  );
}
