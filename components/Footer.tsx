import { Mark, Wordmark } from "./Mark";

const COLS = [
  {
    title: "Product",
    links: [
      { href: "/", label: "home" },
      { href: "#vol-ii", label: "plans" },
      { href: "#vol-iii", label: "setup guide" },
      { href: "/products", label: "developer perks" },
      { href: "#signup", label: "save your wallet" },
    ],
  },
  {
    title: "Developers",
    links: [
      { href: "#docs", label: "docs" },
      { href: "#quickstart", label: "quick start" },
      { href: "#api", label: "api reference" },
      { href: "#sdks", label: "supported sdks" },
    ],
  },
  {
    title: "Help",
    links: [
      { href: "#how-it-works", label: "how the pricing works" },
      { href: "#limits", label: "rate limits" },
      { href: "#errors", label: "common errors" },
      { href: "#status", label: "status page" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-bone border-t border-rule-strong pt-20 pb-10">
      <div className="container-edit">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10">
          <div>
            <div className="flex items-center gap-3 mb-4 text-ink">
              <Mark size={16} />
              <Wordmark />
            </div>
            <p className="text-[13px] text-ink-2 leading-relaxed max-w-[220px]">
              60% off every AI model, paid by the day or week.
            </p>
          </div>
          {COLS.map((c) => (
            <div key={c.title}>
              <p className="kicker mb-5">{c.title}</p>
              <ul className="space-y-3">
                {c.links.map((l) => (
                  <li key={l.href}>
                    <a href={l.href} className="text-[13px] text-ink-2 hover:text-accent transition-colors">
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 pt-6 border-t border-rule flex items-center justify-between gap-4 flex-wrap">
          <p className="font-mono text-[10.5px] tracking-kicker uppercase text-ink-3">
            © cheaperai.tech &middot; built for indie developers
          </p>
          <div className="flex items-center gap-2">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-moss" />
            <span className="font-mono text-[10.5px] tracking-kicker uppercase text-ink-3">
              api · all systems running
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
