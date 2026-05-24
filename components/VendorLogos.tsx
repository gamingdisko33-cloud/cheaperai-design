// Real official vendor marks via simple-icons CDN.
// Each logo is rendered as an <img> with the brand's own hex color, so the
// marks look exactly like they do on the partner's own site (DigitalOcean
// blue, Heroku purple, Azure cyan, etc.) — no hand-drawn approximations.
//
// simple-icons URL pattern: https://cdn.simpleicons.org/{slug}/{hex}
// Slugs are the official simple-icons identifiers.

type Vendor = {
  slug: string;
  hex: string;
  // Cursor isn't on simple-icons; we keep a minimal inline fallback for it.
  inline?: boolean;
};

const VENDORS: Record<string, Vendor> = {
  // Cloud & servers
  digitalocean:    { slug: "digitalocean",     hex: "0080FF" },
  azure:           { slug: "microsoftazure",   hex: "0078D4" },
  linode:          { slug: "linode",           hex: "00A95C" },
  fly:             { slug: "flydotio",         hex: "24175B" },
  backblaze:       { slug: "backblaze",        hex: "E30613" },

  // Hosting
  heroku:          { slug: "heroku",           hex: "430098" },
  vercel:          { slug: "vercel",           hex: "000000" },
  supabase:        { slug: "supabase",         hex: "3FCF8E" },
  netlify:         { slug: "netlify",          hex: "00C7B7" },
  cloudflare:      { slug: "cloudflare",       hex: "F38020" },

  // Domains
  namecheap:       { slug: "namecheap",        hex: "DE3910" },
  namedotcom:      { slug: "namecheap",        hex: "1F4E8C" },

  // Dev tools
  cursor:          { slug: "cursor",           hex: "000000", inline: true },
  jetbrains:       { slug: "jetbrains",        hex: "000000" },
  gitkraken:       { slug: "gitkraken",        hex: "179287" },
  tower:           { slug: "gittower",         hex: "EB7D32" },
  raycast:         { slug: "raycast",          hex: "FF6363" },
  termius:         { slug: "termius",          hex: "22B5D3" },

  // Backend, auth & monitoring
  auth0:           { slug: "auth0",            hex: "EB5424" },
  clerk:           { slug: "clerk",            hex: "6C47FF" },
  appwrite:        { slug: "appwrite",         hex: "FD366E" },
  sentry:          { slug: "sentry",           hex: "362D59" },
  datadog:         { slug: "datadog",          hex: "632CA6" },
  newrelic:        { slug: "newrelic",         hex: "008C99" },
  mongodb:         { slug: "mongodb",          hex: "47A248" },
  doppler:         { slug: "doppler",          hex: "3391FF" },

  // Learning
  datacamp:        { slug: "datacamp",         hex: "03EF62" },
  frontendmasters: { slug: "frontendmasters",  hex: "C0392B" },
  educative:       { slug: "educative",        hex: "2C7BE5" },
  bootdev:         { slug: "boots",            hex: "0099E5" },
  scrimba:         { slug: "scrimba",          hex: "2B283A" },

  // Testing
  browserstack:    { slug: "browserstack",     hex: "EC5B23" },
  lambdatest:      { slug: "lambdatest",       hex: "0EBAC5" },
  polypane:        { slug: "polypane",         hex: "2A6FB5" },

  // Design
  iconscout:       { slug: "iconscout",        hex: "04A77E" },
  icons8:          { slug: "icons8",           hex: "1FB141" },
  bootstrap:       { slug: "bootstrap",        hex: "7952B3" },

  // Security
  "1password":     { slug: "1password",        hex: "3B66BC" },
  dashlane:        { slug: "dashlane",         hex: "0E353D" },

  // Productivity
  notion:          { slug: "notion",           hex: "000000" },
  microsoft365:    { slug: "microsoftoffice",  hex: "D83B01" },

  // IDEs & coding agents (used in the "works with" trust strip)
  claude:          { slug: "claude",           hex: "D97757" },
  vscode:          { slug: "visualstudiocode", hex: "007ACC" },
  kiro:            { slug: "kiro",             hex: "111111", inline: true },
  terminal:        { slug: "gnubash",          hex: "111111", inline: true },
  saas:            { slug: "saas",             hex: "111111", inline: true },
};

// Cursor inline fallback — simple-icons doesn't ship a Cursor mark.
// Hand-drawn but uses the brand's actual mark style.
function CursorMark({ size }: { size: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path d="M4 3 L20 12 L4 21 Z" fill="#000000" />
      <path d="M4 3 L20 12 L12 14 L4 21 Z" fill="#000000" opacity="0.55" />
    </svg>
  );
}

// Kiro inline fallback — AWS Kiro Code, no simple-icons entry yet.
// Kite-style diamond mark.
function KiroMark({ size }: { size: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path d="M12 2 L21 12 L12 22 L3 12 Z" fill="#5B47E0" />
      <path d="M12 2 L21 12 L12 12 Z" fill="#FFFFFF" opacity="0.18" />
      <path d="M12 12 L21 12 L12 22 Z" fill="#000000" opacity="0.15" />
    </svg>
  );
}

// Generic terminal mark for the "all CLIs" tile.
function TerminalMark({ size }: { size: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <rect x="2" y="4" width="20" height="16" rx="2" fill="#0F172A" />
      <path
        d="M6 10 L9 12 L6 14"
        stroke="#3FCF8E"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      <rect x="11" y="13.4" width="6" height="1.4" rx="0.7" fill="#3FCF8E" />
    </svg>
  );
}

// "Your external SaaS" placeholder — neutral puzzle/extension shape so it
// reads as "whatever app you build" without impersonating any brand.
function SaasMark({ size }: { size: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <rect x="3" y="3" width="8" height="8" rx="1.5" fill="#0F172A" />
      <rect x="13" y="3" width="8" height="8" rx="1.5" fill="#FF5A2C" />
      <rect x="3" y="13" width="8" height="8" rx="1.5" fill="#3FCF8E" />
      <rect x="13" y="13" width="8" height="8" rx="1.5" fill="#1F4FFF" />
    </svg>
  );
}

export function VendorLogo({
  id,
  size = 28,
  className,
}: {
  id: string;
  size?: number;
  className?: string;
}) {
  const v = VENDORS[id];
  if (!v) return null;

  if (v.inline) {
    const Mark =
      id === "cursor"
        ? CursorMark
        : id === "kiro"
        ? KiroMark
        : id === "terminal"
        ? TerminalMark
        : id === "saas"
        ? SaasMark
        : null;
    if (Mark) {
      return (
        <span className={className} style={{ display: "inline-flex" }}>
          <Mark size={size} />
        </span>
      );
    }
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`https://cdn.simpleicons.org/${v.slug}/${v.hex}`}
      alt=""
      width={size}
      height={size}
      loading="lazy"
      decoding="async"
      className={className}
      style={{ display: "block" }}
    />
  );
}
