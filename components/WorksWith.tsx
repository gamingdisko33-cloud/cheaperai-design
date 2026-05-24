// WorksWith — small trust strip showing the editors, agents and CLIs that
// already drop straight onto cheaperai. Two lines of config, no SDK swap,
// no migration. Lives just under the Hero / BetaTrust pair on the home
// page so the proof lands before the price talk starts.

import Reveal from "./Reveal";
import { VendorLogo } from "./VendorLogos";

type Tool = {
  id: string;
  name: string;
  note: string;
};

const TOOLS: Tool[] = [
  { id: "claude",   name: "Claude Code",       note: "official agent CLI"      },
  { id: "cursor",   name: "Cursor",            note: "AI-first editor"          },
  { id: "vscode",   name: "VS Code",           note: "Copilot, Cline, Continue" },
  { id: "kiro",     name: "Kiro Code",         note: "AWS coding agent"         },
  { id: "terminal", name: "Any CLI",           note: "curl, bash, ollama"       },
  { id: "saas",     name: "Your external SaaS", note: "production traffic"      },
];

export default function WorksWith() {
  return (
    <section
      aria-label="Works with the tools you already use"
      className="border-b border-rule bg-paper"
    >
      <div className="container-edit py-14 sm:py-16">
        <Reveal>
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <div>
              <p className="kicker">works with what you already use</p>
              <h2 className="serif-display text-[1.7rem] sm:text-[2rem] leading-tight mt-2 text-ink max-w-[40ch]">
                Drop it into{" "}
                <em className="text-accent">Claude Code, Cursor, VS Code,
                Kiro</em>{" "}
                — or your own app. Two lines of config.
              </h2>
            </div>
            <p className="marginalia max-w-[32ch]">
              Anything that speaks the OpenAI or Anthropic API speaks
              cheaperai. No SDK swap, no migration.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <ul
            className="mt-10 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-0 border-t-2 border-ink border-l border-rule"
          >
            {TOOLS.map((t) => (
              <li
                key={t.id}
                className="group flex flex-col items-start gap-3 p-5 border-r border-b border-rule bg-paper hover:bg-bone transition-colors"
              >
                <span className="inline-flex items-center justify-center h-9 w-9 rounded-md border border-rule bg-surface">
                  <VendorLogo id={t.id} size={22} />
                </span>
                <div>
                  <p className="text-[13.5px] font-semibold text-ink leading-tight">
                    {t.name}
                  </p>
                  <p className="font-mono text-[10.5px] tracking-kicker uppercase text-ink-3 mt-1.5">
                    {t.note}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.15}>
          <p className="mt-6 text-[12.5px] text-ink-3 max-w-[72ch]">
            If it can hit{" "}
            <code className="font-mono text-ink">https://api.openai.com</code>{" "}
            or{" "}
            <code className="font-mono text-ink">https://api.anthropic.com</code>,
            it can hit cheaperai. Point the base URL at us, drop in your key,
            keep your code.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
