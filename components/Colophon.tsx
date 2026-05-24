import { ArrowUpRight } from "lucide-react";
import Reveal from "./Reveal";
import ContactBar from "./ContactBar";

// Closing section — one clear next step, in plain language.

export default function Colophon() {
  return (
    <section className="py-28 sm:py-36 border-t border-ink" id="colophon">
      <div className="container-edit">
        <Reveal>
          <p className="kicker mb-8">one last thing</p>
        </Reveal>

        <Reveal delay={0.05}>
          <h2 className="h-display max-w-[18ch]">
            One key. <em className="text-accent">Every tool, 60% off.</em>
          </h2>
        </Reveal>

        <Reveal delay={0.15}>
          <p className="lede mt-10 max-w-[48ch]">
            Sign in with email or GitHub. Your key works in under a minute.
            You only pay when you pick a plan — and the dev perks unlock
            the moment you do.
          </p>
        </Reveal>

        <Reveal delay={0.2}>
          <div className="mt-14 flex flex-wrap items-center gap-3">
            <a href="#signup" className="btn">
              save your wallet
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <a href="#docs" className="btn-ghost">
              read the docs
            </a>
          </div>
        </Reveal>

        <Reveal delay={0.25}>
          <div className="mt-10 border-t border-rule pt-5">
            <ContactBar label="want a perk? dm us:" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
