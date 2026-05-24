# cheaperai · editorial redesign

A Hallmark-pass redesign of the cheaperai.tech landing page. The original
glassmorphic dark theme has been replaced with an **editorial spec-sheet**
macrostructure — closer to a printed prospectus than a SaaS hero page.

## Macrostructure

```
masthead
  hero            — issue stamp · display headline · lede · cta
  vol-i           — pricing rate card + feature matrix
  vol-ii          — compatibility article + code diff
  vol-iii         — typographic model index (catalog)
  vol-iv          — competitor comparison table
  vol-v           — seedance suite plates
  colophon        — closing cta + brand details
footer
```

## Theme: "Bone & Ink"

| Token              | OKLCH value                  | Notes                       |
|--------------------|------------------------------|-----------------------------|
| `--paper`          | `oklch(0.972 0.005 92)`      | warm bone background        |
| `--ink`            | `oklch(0.18 0.020 250)`      | primary text / hairline     |
| `--accent`         | `oklch(0.58 0.18 32)`        | burnt sienna                |
| `--cobalt`         | `oklch(0.42 0.16 255)`       | ink-blue for data           |
| `--moss`           | `oklch(0.46 0.10 145)`       | status / additions          |

All tokens locked as CSS custom properties in `app/globals.css`. No inline
hex codes anywhere in the codebase (per Hallmark `locked-tokens` rule).

## Type pairing

- **Display / editorial** — Fraunces (variable; SOFT 30→100, opsz auto)
- **UI / body** — Sora (geometric sans, 300/400/500/600)
- **Mono / code** — JetBrains Mono

## Animation policy

- Reveals are **opacity-only by default** (no Y-translate slop)
- Easing `cubic-bezier(0.2, 0.65, 0.3, 1)` — slow, editorial
- Billing toggle uses a `layoutId` sliding pill (one micro-interaction)
- Count-ups in catalog summary, ease-out, once
- Everything respects `prefers-reduced-motion: reduce`

## Removed (anti-AI-slop)

- Aurora blob backgrounds
- Glassmorphism everywhere
- Magnetic CTA hover
- Marquee logo strip (cliché)
- Typewriter code effect (cliché)
- Fake testimonials with invented names (honest-copy rule)
- Shimmer "60% off retail" pills
- Gradient buttons
- Rotating conic-gradient borders

## Kept (real value)

- Comparison table — Retail / OpenRouter / Together / Fireworks / cheaperai
- Pricing rate card — 8 tiers, daily / weekly, real numbers
- Feature matrix — 7 features × 8 tiers
- Real SVG provider marks (OpenAI, Anthropic, Google, Meta, DeepSeek,
  Mistral, xAI, ByteDance, Black Forest, Stability, Cohere)
- Subtle scroll reveals (Hallmark-compliant)
- Catalog as a typographic index of real model identifiers

## Run

```bash
cd F:\cheaperai-design
npm install
npm run dev
```

Open http://localhost:3000

## File map

```
app/
  layout.tsx                   — Sora · Fraunces · JetBrains Mono
  globals.css                  — locked OKLCH tokens + editorial primitives
  page.tsx                     — composes the masthead → volumes → colophon
components/
  Masthead.tsx                 — top nav
  Mark.tsx                     — brand mark + wordmark (hairline only)
  Hero.tsx                     — issue stamp / display / lede / cta
  VolumeHead.tsx               — numbered section header
  VolumeI_Pricing.tsx          — rate card + feature matrix
  VolumeII_Compatibility.tsx   — article + code diff
  VolumeIII_Catalog.tsx        — typographic model index
  VolumeIV_Comparison.tsx      — competitor data table
  VolumeV_Seedance.tsx         — media plates + per-second compare
  MediaFrame.tsx               — hairline-framed plate placeholder
  Colophon.tsx                 — closing
  Footer.tsx                   — link grid + status
  Reveal.tsx                   — opacity-only scroll reveal
  CountUp.tsx                  — ease-out counter
  ProviderLogos.tsx            — 11 monochrome SVG marks
```

## Slop-gate self-critique

| Axis          | Score | Notes                                                                 |
|---------------|------:|-----------------------------------------------------------------------|
| Philosophy    | 4 / 5 | Editorial spec-sheet voice is consistent; could push further.         |
| Hierarchy     | 5 / 5 | One H1, numbered Volume hierarchy, hairline rules establish rhythm.   |
| Execution     | 4 / 5 | Tabular nums, OKLCH tokens, 4pt spacing. Minor: tighten table padding |
|               |       | at <768px.                                                            |
| Specificity   | 4 / 5 | Real model identifiers and rate numbers; not generic.                 |
| Restraint     | 4 / 5 | One accent color, one micro-interaction (billing pill). No glow.      |
| Variety       | 4 / 5 | Structurally distinct from the original dark-glass build. Each volume |
|               |       | has its own internal pattern (grid, article, index, table, plates).   |

All scores ≥ 3 → ship.
