import Link from "next/link";
import { Mark, Wordmark } from "./Mark";

const NAV = [
  { href: "#vol-i",   label: "compare prices" },
  { href: "#vol-ii",  label: "plans" },
  { href: "#vol-iii", label: "setup" },
  { href: "/products", label: "perks" },
  { href: "#docs",    label: "docs" },
];

export default function Masthead() {
  return (
    <header className="border-b border-ink/15 bg-paper">
      <div className="container-edit flex items-center justify-between h-14">
        <Link href="/" className="flex items-center gap-3 text-ink">
          <Mark size={16} />
          <Wordmark />
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          {NAV.map((n) =>
            n.href.startsWith("/") ? (
              <Link
                key={n.href}
                href={n.href}
                className="text-[12px] text-ink-2 hover:text-ink transition-colors"
              >
                {n.label}
              </Link>
            ) : (
              <a
                key={n.href}
                href={n.href}
                className="text-[12px] text-ink-2 hover:text-ink transition-colors"
              >
                {n.label}
              </a>
            )
          )}
        </nav>

        <div className="flex items-center gap-3">
          <a href="#signin" className="text-[12px] text-ink-2 hover:text-ink hidden sm:inline">
            sign in
          </a>
          <a href="#signup" className="btn">
            save your wallet
          </a>
        </div>
      </div>
    </header>
  );
}
