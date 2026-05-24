import { ArrowUpRight } from "lucide-react";
import Reveal from "./Reveal";
import SavingsCalculator from "./SavingsCalculator";

// Plain-English hero. The reader is a developer who pays an AI bill every
// month. We talk about "what you'd normally pay" instead of "retail",
// and "the AI models you already use" instead of "LLM calls".

export default function Hero() {
  return (
    <section className="relative pt-12 pb-20 sm:pt-20 sm:pb-28">
      <div className="container-edit grid lg:grid-cols-[1.15fr_1fr] gap-12 lg:gap-20 items-center">
        {/* Left: editorial pitch */}
        <div>
          <Reveal>
            <div className="flex items-center gap-3 text-ink-3 mb-10">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-accent animate-pulse" />
              <span className="eyebrow">limited spots · {new Date().getFullYear()}</span>
              <span className="h-px w-8 bg-rule-strong" />
              <span className="eyebrow">burning our investors&apos; money</span>
            </div>
          </Reveal>

          <Reveal delay={0.05}>
            <h1 className="h-display max-w-[15ch]">
              Pay less for every{" "}
              <em className="text-accent">AI model &amp; dev tool.</em>
            </h1>
          </Reveal>

          <Reveal delay={0.15}>
            <p className="lede mt-8 max-w-[46ch]">
              The same Claude, GPT, Gemini and 365 other AI models —{" "}
              <span className="text-ink font-semibold">plus the cloud servers,
              domains and dev tools</span> you already buy — for{" "}
              <span className="text-accent font-semibold">60% less</span>{" "}
              than going direct. Pay by the day or week. No yearly contract.
            </p>
          </Reveal>

          <Reveal delay={0.25}>
            <div className="mt-10 flex flex-wrap items-center gap-3">
              <a href="#signup" className="btn">
                save your wallet
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <a href="#vol-ii" className="btn-ghost">
                see the price list
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.35}>
            <p className="mt-6 marginalia max-w-[46ch]">
              No credit card needed · two-line code change · daily plans
              expire after 24 hours — nothing renews on its own. Spots are
              limited while we&apos;re subsidising the difference.
            </p>
          </Reveal>
        </div>

        {/* Right: savings calculator, vertically centred next to the pitch */}
        <Reveal delay={0.1}>
          <SavingsCalculator />
        </Reveal>
      </div>
    </section>
  );
}
