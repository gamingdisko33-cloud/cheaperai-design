import Reveal from "./Reveal";
import VolumeHead from "./VolumeHead";
import CountUp from "./CountUp";

// Volume III — the catalog as a typographic index.
// A real index of representative models, listed under each modality.
// No glass cards, no glow halos — just typography.

type Group = {
  label: string;
  count: number;
  hue: string; // used only for tiny dot
  models: string[];
};

const GROUPS: Group[] = [
  {
    label: "Text",
    count: 179,
    hue: "var(--ink)",
    models: [
      "claude-3-haiku", "claude-3.5-sonnet", "claude-3-opus",
      "deepseek-v3", "deepseek-r1", "gemini-1.5-flash",
      "gemini-1.5-pro", "gpt-4o-mini", "gpt-4o",
      "grok-2", "grok-2-mini", "llama-3.3-70b",
      "llama-3.1-405b", "mistral-large", "mistral-small",
      "qwen2.5-72b",
    ],
  },
  {
    label: "Vision",
    count: 165,
    hue: "var(--cobalt)",
    models: [
      "claude-3.5-sonnet-vision", "gemini-2.5-pro-vision",
      "gpt-4o-vision", "llama-3.2-90b-vision", "pixtral-large",
      "qwen2-vl-72b",
    ],
  },
  {
    label: "Image",
    count: 7,
    hue: "var(--accent)",
    models: [
      "nano-banana", "flux-1.1-pro", "flux-schnell",
      "gpt-image-1", "ideogram-v2", "recraft-v3",
      "seedream-3",
    ],
  },
  {
    label: "Video",
    count: 13,
    hue: "var(--moss)",
    models: [
      "seedance-1-pro", "seedance-1-lite", "veo-3", "veo-2",
      "kling-2", "kling-1.6", "sora-1", "minimax-hailuo",
      "pika-2", "runway-gen3", "haiper-2", "lumalabs-ray",
      "wan-2.1",
    ],
  },
  {
    label: "Audio",
    count: 2,
    hue: "var(--accent-soft)",
    models: ["gpt-audio", "gpt-audio-mini"],
  },
];

export default function VolumeIIICatalog() {
  return (
    <section className="py-24 sm:py-28" id="vol-iv">
      <div className="container-edit">
        <Reveal>
          <VolumeHead
            numeral="IV"
            title="Every model you can use"
            aside={
              <span className="kicker">
                <CountUp to={368} /> models · 5 kinds
              </span>
            }
          />
        </Reveal>

        <Reveal delay={0.05}>
          <p className="lede mt-10 max-w-[48ch]">
            All 368 models work with a single key. Here&apos;s a sample of
            the ones people use most.
          </p>
        </Reveal>

        <div className="mt-14 grid lg:grid-cols-[200px_1fr] gap-12">
          {/* Left rail: summary counts */}
          <Reveal>
            <ul className="space-y-3 lg:sticky lg:top-20">
              {GROUPS.map((g) => (
                <li
                  key={g.label}
                  className="flex items-baseline justify-between border-b border-rule pb-3"
                >
                  <span className="flex items-center gap-2">
                    <span
                      className="inline-block h-1.5 w-1.5 rounded-full"
                      style={{ background: g.hue }}
                    />
                    <span className="text-[14px] text-ink">{g.label}</span>
                  </span>
                  <span className="font-mono text-[12px] text-ink-3 tnum">
                    <CountUp to={g.count} />
                  </span>
                </li>
              ))}
            </ul>
          </Reveal>

          {/* Right: typographic index */}
          <Reveal delay={0.08}>
            <div className="space-y-12">
              {GROUPS.map((g) => (
                <div key={g.label}>
                  <div className="flex items-baseline justify-between mb-4 border-b border-ink pb-2">
                    <h3 className="h-section text-ink">{g.label}</h3>
                    <span className="kicker">
                      <CountUp to={g.count} /> total
                    </span>
                  </div>
                  <ul className="grid grid-cols-2 md:grid-cols-3 gap-x-6 gap-y-2 font-mono text-[12.5px] text-ink-2">
                    {g.models.map((m) => (
                      <li
                        key={m}
                        className="border-b border-rule/60 py-1.5 hover:text-ink transition-colors"
                      >
                        {m}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
