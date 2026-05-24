import { ArrowUpRight } from "lucide-react";
import Reveal from "./Reveal";
import VolumeHead from "./VolumeHead";
import { ProviderLogo, ProviderName } from "./ProviderLogos";

// Volume I — Side-by-side comparison.
// One row per popular model. Columns: provider's own price, three resellers,
// then us. Our column gets a paper-accent stripe so the eye lands on it.

type Row = {
  model: string;
  provider: ProviderName;
  retail: number;
  openrouter: number;
  together: number;
  fireworks: number;
  cheaperai: number;
};

const ROWS: Row[] = [
  { model: "claude-3.5-sonnet", provider: "Anthropic", retail: 3.00, openrouter: 3.00, together: 3.00, fireworks: 3.00, cheaperai: 1.20 },
  { model: "gpt-4o",            provider: "OpenAI",    retail: 5.00, openrouter: 5.00, together: 5.00, fireworks: 5.00, cheaperai: 2.00 },
  { model: "gemini-2.5-pro",    provider: "Google",    retail: 2.50, openrouter: 2.50, together: 2.50, fireworks: 2.50, cheaperai: 1.00 },
  { model: "llama-3.3-70b",     provider: "Meta",      retail: 0.88, openrouter: 0.90, together: 0.88, fireworks: 0.90, cheaperai: 0.35 },
  { model: "deepseek-v3",       provider: "DeepSeek",  retail: 0.27, openrouter: 0.27, together: 0.30, fireworks: 0.28, cheaperai: 0.11 },
  { model: "mistral-large",     provider: "Mistral",   retail: 2.00, openrouter: 2.00, together: 2.00, fireworks: 2.00, cheaperai: 0.80 },
  { model: "grok-2",            provider: "xAI",       retail: 2.00, openrouter: 2.00, together: 2.00, fireworks: 2.00, cheaperai: 0.80 },
];

const fmt = (n: number) => `$${n.toFixed(2)}`;

export default function VolumeIVComparison() {
  return (
    <section className="py-24 sm:py-28 bg-bone" id="vol-i">
      <div className="container-edit">
        <Reveal>
          <VolumeHead
            numeral="I"
            title="What it costs everywhere else"
            aside={<span className="kicker">price per 1M input tokens</span>}
          />
        </Reveal>

        <Reveal delay={0.05}>
          <p className="lede mt-10 max-w-[56ch]">
            Here&apos;s what each model costs on the provider&apos;s own
            website, on three other resellers, and on cheaperai. Every
            number is public — check them yourself.
          </p>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="mt-12 overflow-x-auto -mx-6 sm:mx-0">
            <table className="tbl min-w-[820px] mx-6 sm:mx-0">
              <thead>
                <tr>
                  <th className="w-[260px]">Model</th>
                  <th>Provider</th>
                  <th>OpenRouter</th>
                  <th>Together</th>
                  <th>Fireworks</th>
                  <th className="text-paper bg-ink">cheaperai</th>
                  <th className="text-right">You save</th>
                </tr>
              </thead>
              <tbody>
                {ROWS.map((r) => {
                  const save = Math.round(
                    ((r.retail - r.cheaperai) / r.retail) * 100,
                  );
                  return (
                    <tr key={r.model}>
                      <td>
                        <div className="flex items-center gap-3">
                          <ProviderLogo name={r.provider} className="h-4 w-4 text-ink-3" />
                          <span className="text-[13px] text-ink">{r.model}</span>
                        </div>
                      </td>
                      <td><span className="num">{fmt(r.retail)}</span></td>
                      <td><span className="num">{fmt(r.openrouter)}</span></td>
                      <td><span className="num">{fmt(r.together)}</span></td>
                      <td><span className="num">{fmt(r.fireworks)}</span></td>
                      {/* Highlight cell — our price is the visual hero of every row */}
                      <td className="bg-[color:var(--accent-soft)]/30 border-l border-r border-ink/15">
                        <span className="font-mono text-[15px] font-bold text-accent tnum">
                          {fmt(r.cheaperai)}
                        </span>
                      </td>
                      <td className="text-right">
                        <span className="font-mono text-[12px] font-semibold text-ink">−{save}%</span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
              <tfoot>
                <tr>
                  <td colSpan={7} className="pt-4 text-[12px] text-ink-3 border-b-0">
                    Prices rounded to the nearest cent. Pulled from each
                    provider&apos;s public pricing page.
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>
        </Reveal>

        <Reveal delay={0.15}>
          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-ink pt-6">
            <p className="text-[14px] text-ink-2 max-w-[52ch]">
              Same model. Same code. Half the bill. No platform fee, no
              minimum spend, no surprise auto-renew on daily plans.
            </p>
            <a href="#signup" className="btn">
              save your wallet
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
