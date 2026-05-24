// Developer perks — the tools you'd actually buy, at half the price.
//
// We bought extra server capacity and prepaid for partner credits. Instead
// of letting them expire, we hand them to developers at roughly half off.
// Everything in this list lands between 50% and 60% off the regular price.

export type Category =
  | "cloud"
  | "hosting"
  | "domains"
  | "tools"
  | "backend"
  | "learning"
  | "testing"
  | "design"
  | "security"
  | "productivity";

export type Tone = "ink" | "cobalt" | "moss" | "accent";

export type Product = {
  id: string;
  vendor: string;
  vendorMark: string; // matches VendorLogos key
  title: string;
  about: string;
  offer: string;
  retail: string;
  our: string;
  savings: string;
  duration: string;
  category: Category;
  tone: Tone;
  featured?: boolean;
  inventory?: string;
};

export const CATEGORIES: { key: Category | "all"; label: string }[] = [
  { key: "all",          label: "all perks" },
  { key: "cloud",        label: "cloud & servers" },
  { key: "hosting",      label: "hosting" },
  { key: "domains",      label: "domains" },
  { key: "tools",        label: "dev tools" },
  { key: "backend",      label: "backend & monitoring" },
  { key: "learning",     label: "learning" },
  { key: "testing",      label: "testing" },
  { key: "design",       label: "design" },
  { key: "security",     label: "security" },
  { key: "productivity", label: "productivity" },
];

export const PRODUCTS: Product[] = [
  /* ─────────────── Cloud & servers ─────────────── */
  {
    id: "digitalocean",
    vendor: "DigitalOcean",
    vendorMark: "digitalocean",
    title: "$200 in cloud credit for $90",
    about: "Cloud servers, databases and object storage in 14 regions.",
    offer: "$200 in DigitalOcean credit you can spend on servers, databases or storage over 12 months.",
    retail: "$200", our: "$90", savings: "55% off",
    duration: "12 months",
    category: "cloud", tone: "cobalt", featured: true,
    inventory: "limited · 240 seats left",
  },
  {
    id: "azure",
    vendor: "Microsoft Azure",
    vendorMark: "azure",
    title: "Azure credit + 25 free services",
    about: "Microsoft's cloud. Run virtual machines, databases, AI, anything.",
    offer: "$100 in Azure credit plus free access to 25+ cloud services for a year.",
    retail: "$250", our: "$110", savings: "56% off",
    duration: "12 months",
    category: "cloud", tone: "cobalt", featured: true,
    inventory: "limited · 150 seats left",
  },
  {
    id: "heroku",
    vendor: "Heroku",
    vendorMark: "heroku",
    title: "Heroku Hobby + $400 in credit",
    about: "Push your code, Heroku runs it. Works with Node, Python, Ruby, Go.",
    offer: "Twelve months of the Hobby plan plus $400 of platform credit on top.",
    retail: "$400", our: "$175", savings: "56% off",
    duration: "12 months",
    category: "hosting", tone: "ink", featured: true,
    inventory: "limited · 180 seats left",
  },
  {
    id: "linode",
    vendor: "Linode",
    vendorMark: "linode",
    title: "$100 Linode credit for $45",
    about: "Akamai's cloud — predictable bandwidth, 11 data centres.",
    offer: "$100 in Linode compute credit, good for 90 days.",
    retail: "$100", our: "$45", savings: "55% off",
    duration: "90 days",
    category: "cloud", tone: "cobalt",
    inventory: "limited · 120 seats left",
  },
  {
    id: "fly",
    vendor: "Fly.io",
    vendorMark: "fly",
    title: "$120 Fly.io credit for $52",
    about: "Run containers in 35 cities worldwide. Scales to zero when idle.",
    offer: "$120 in Fly.io platform credit, good for 6 months.",
    retail: "$120", our: "$52", savings: "57% off",
    duration: "6 months",
    category: "cloud", tone: "cobalt",
  },
  {
    id: "backblaze",
    vendor: "Backblaze",
    vendorMark: "backblaze",
    title: "1TB of storage for a year",
    about: "Cheap S3-compatible storage. Free outbound to Cloudflare and Vercel.",
    offer: "12 months of 1TB B2 storage, paid once.",
    retail: "$72", our: "$32", savings: "56% off",
    duration: "12 months",
    category: "cloud", tone: "ink",
  },

  /* ─────────────── Hosting ─────────────── */
  {
    id: "vercel",
    vendor: "Vercel",
    vendorMark: "vercel",
    title: "Vercel Pro for 3 months",
    about: "The easiest place to host a Next.js site. Preview links on every push.",
    offer: "Three months of the Pro plan ($20/mo retail), one flat payment.",
    retail: "$60", our: "$28", savings: "53% off",
    duration: "3 months",
    category: "hosting", tone: "ink",
  },
  {
    id: "supabase",
    vendor: "Supabase",
    vendorMark: "supabase",
    title: "Supabase Pro for 6 months",
    about: "Database, login, file uploads in one box. Open-source Firebase.",
    offer: "Six months of a Pro project ($25/mo retail) — $65 once.",
    retail: "$150", our: "$65", savings: "57% off",
    duration: "6 months",
    category: "hosting", tone: "moss",
  },
  {
    id: "netlify",
    vendor: "Netlify",
    vendorMark: "netlify",
    title: "Netlify Pro for 3 months",
    about: "Static and Jamstack hosting with serverless functions and forms.",
    offer: "Three months of the Pro plan ($19/mo retail) for $25 flat.",
    retail: "$57", our: "$25", savings: "56% off",
    duration: "3 months",
    category: "hosting", tone: "ink",
  },
  {
    id: "cloudflare",
    vendor: "Cloudflare",
    vendorMark: "cloudflare",
    title: "Cloudflare Pro for 6 months",
    about: "CDN, DDoS protection, Workers, R2 storage and image resizing.",
    offer: "Six months of the Pro plan (normally $20/mo) for $50.",
    retail: "$120", our: "$50", savings: "58% off",
    duration: "6 months",
    category: "hosting", tone: "accent",
  },

  /* ─────────────── Domains ─────────────── */
  {
    id: "namecheap",
    vendor: "Namecheap",
    vendorMark: "namecheap",
    title: "3 domains + 1 free SSL",
    about: "Domain registrar with WHOIS privacy included.",
    offer: "Three first-year domains plus a 1-year SSL certificate for $22.",
    retail: "$50", our: "$22", savings: "56% off",
    duration: "1 year",
    category: "domains", tone: "moss", featured: true,
    inventory: "rolling release · resets weekly",
  },
  {
    id: "namedotcom",
    vendor: "Name.com",
    vendorMark: "namedotcom",
    title: "One premium domain",
    about: "Pick from .live, .studio, .app, .dev and 20+ other endings.",
    offer: "One premium domain on a select TLD for 12 months, paid once.",
    retail: "$40", our: "$18", savings: "55% off",
    duration: "1 year",
    category: "domains", tone: "moss",
  },

  /* ─────────────── Dev tools ─────────────── */
  {
    id: "cursor",
    vendor: "Cursor",
    vendorMark: "cursor",
    title: "Cursor Pro for 1 year",
    about: "The AI-first code editor. Looks like VS Code, edits across files.",
    offer: "Twelve months of Cursor Pro — agent mode, unlimited slow requests.",
    retail: "$240", our: "$108", savings: "55% off",
    duration: "12 months",
    category: "tools", tone: "accent", featured: true,
    inventory: "limited · 60 seats left",
  },
  {
    id: "jetbrains",
    vendor: "JetBrains",
    vendorMark: "jetbrains",
    title: "JetBrains All Products for 1 year",
    about: "IntelliJ, PyCharm, WebStorm, GoLand, Rider — all of them.",
    offer: "Twelve months of the All Products Pack, every JetBrains IDE included.",
    retail: "$250", our: "$110", savings: "56% off",
    duration: "12 months",
    category: "tools", tone: "ink",
  },
  {
    id: "gitkraken",
    vendor: "GitKraken",
    vendorMark: "gitkraken",
    title: "GitKraken Pro for 1 year",
    about: "Cross-platform Git client. Visual commit graph, PR management.",
    offer: "Twelve months of GitKraken Pro for $36 — that's $3/mo.",
    retail: "$84", our: "$36", savings: "57% off",
    duration: "12 months",
    category: "tools", tone: "moss",
  },
  {
    id: "tower",
    vendor: "Tower",
    vendorMark: "tower",
    title: "Tower for Git, 1 year",
    about: "Mac and Windows Git client. The one most senior developers use.",
    offer: "One full year of Tower Pro, $35 once.",
    retail: "$79", our: "$35", savings: "56% off",
    duration: "12 months",
    category: "tools", tone: "ink",
  },
  {
    id: "raycast",
    vendor: "Raycast",
    vendorMark: "raycast",
    title: "Raycast Pro for 1 year",
    about: "Mac launcher with AI, clipboard history, window snapping built in.",
    offer: "Twelve months of Raycast Pro (normally $96/yr) for $42.",
    retail: "$96", our: "$42", savings: "56% off",
    duration: "12 months",
    category: "tools", tone: "accent",
  },
  {
    id: "termius",
    vendor: "Termius",
    vendorMark: "termius",
    title: "Termius Pro for 6 months",
    about: "SSH client that syncs across your laptop, phone and tablet.",
    offer: "Six months of Termius Pro for $26.",
    retail: "$60", our: "$26", savings: "57% off",
    duration: "6 months",
    category: "tools", tone: "ink",
  },

  /* ─────────────── Backend, auth & monitoring ─────────────── */
  {
    id: "auth0",
    vendor: "Auth0",
    vendorMark: "auth0",
    title: "Auth0 Essentials for 6 months",
    about: "Drop-in login. Google, GitHub, passwords, MFA — anything.",
    offer: "Six months of Essentials (normally $35/mo) for $90.",
    retail: "$210", our: "$90", savings: "57% off",
    duration: "6 months",
    category: "backend", tone: "accent",
  },
  {
    id: "clerk",
    vendor: "Clerk",
    vendorMark: "clerk",
    title: "Clerk Pro for 6 months",
    about: "Modern auth and user management with prebuilt UI components.",
    offer: "Six months of Clerk Pro for $65 — keep the free tier afterward.",
    retail: "$150", our: "$65", savings: "57% off",
    duration: "6 months",
    category: "backend", tone: "ink",
  },
  {
    id: "appwrite",
    vendor: "Appwrite",
    vendorMark: "appwrite",
    title: "Appwrite Pro for 6 months",
    about: "Open-source backend. Two Pro projects, $40/mo of resources each.",
    offer: "Six months of Appwrite's Pro plan for two projects.",
    retail: "$240", our: "$105", savings: "56% off",
    duration: "6 months",
    category: "backend", tone: "moss",
  },
  {
    id: "sentry",
    vendor: "Sentry",
    vendorMark: "sentry",
    title: "Sentry Team plan for 6 months",
    about: "Catches the bug, points at the exact line of code that failed.",
    offer: "Six months of the Team tier (normally $26/mo) for $68.",
    retail: "$156", our: "$68", savings: "56% off",
    duration: "6 months",
    category: "backend", tone: "ink",
  },
  {
    id: "datadog",
    vendor: "Datadog",
    vendorMark: "datadog",
    title: "Datadog Pro for 12 months",
    about: "Monitors your servers, your app, and the database all in one screen.",
    offer: "One year of Datadog Pro (10 hosts) for $155.",
    retail: "$360", our: "$155", savings: "57% off",
    duration: "12 months",
    category: "backend", tone: "accent",
  },
  {
    id: "newrelic",
    vendor: "New Relic",
    vendorMark: "newrelic",
    title: "New Relic Standard for 6 months",
    about: "Full-stack observability. APM, infra, logs, browser monitoring.",
    offer: "Six months of New Relic Standard ($300/mo retail value) for $85.",
    retail: "$200", our: "$85", savings: "58% off",
    duration: "6 months",
    category: "backend", tone: "cobalt",
  },
  {
    id: "mongodb",
    vendor: "MongoDB",
    vendorMark: "mongodb",
    title: "$100 Atlas credit + Compass",
    about: "The document database. Atlas runs it for you in the cloud.",
    offer: "$100 of Atlas credit, MongoDB Compass, and free certification access.",
    retail: "$150", our: "$42", savings: "72% off",
    duration: "12 months",
    category: "backend", tone: "moss",
  },
  {
    id: "doppler",
    vendor: "Doppler",
    vendorMark: "doppler",
    title: "Doppler Team for 6 months",
    about: "One place for all your API keys, env vars and secrets.",
    offer: "Six months of the Team plan ($15/mo retail) for $40.",
    retail: "$90", our: "$40", savings: "56% off",
    duration: "6 months",
    category: "backend", tone: "ink",
  },

  /* ─────────────── Learning ─────────────── */
  {
    id: "datacamp",
    vendor: "DataCamp",
    vendorMark: "datacamp",
    title: "DataCamp Premium for 6 months",
    about: "Hands-on Python, SQL, R and machine-learning courses.",
    offer: "Six months of unlimited Premium access — every track, every project.",
    retail: "$174", our: "$75", savings: "57% off",
    duration: "6 months",
    category: "learning", tone: "moss",
  },
  {
    id: "frontendmasters",
    vendor: "Frontend Masters",
    vendorMark: "frontendmasters",
    title: "Frontend Masters for 6 months",
    about: "The deepest JavaScript, React, CSS and Node.js video courses.",
    offer: "Six months of full access to every course in the library.",
    retail: "$234", our: "$99", savings: "58% off",
    duration: "6 months",
    category: "learning", tone: "ink",
  },
  {
    id: "educative",
    vendor: "Educative",
    vendorMark: "educative",
    title: "Educative for 6 months",
    about: "Text-first courses you can run code in. No videos to scrub.",
    offer: "Six months of unlimited access to 70+ courses.",
    retail: "$174", our: "$75", savings: "57% off",
    duration: "6 months",
    category: "learning", tone: "cobalt",
  },
  {
    id: "bootdev",
    vendor: "Boot.dev",
    vendorMark: "bootdev",
    title: "Boot.dev Pro for 3 months",
    about: "Game-like backend learning — Go, Python, TypeScript, devops.",
    offer: "Three months of interactive Pro membership.",
    retail: "$87", our: "$38", savings: "56% off",
    duration: "3 months",
    category: "learning", tone: "moss",
  },
  {
    id: "scrimba",
    vendor: "Scrimba",
    vendorMark: "scrimba",
    title: "Scrimba Pro for 6 months",
    about: "Interactive video tutorials you can pause and edit the code.",
    offer: "Six months of Pro — 40+ courses, including the Frontend Path.",
    retail: "$84", our: "$36", savings: "57% off",
    duration: "6 months",
    category: "learning", tone: "accent",
  },

  /* ─────────────── Testing ─────────────── */
  {
    id: "browserstack",
    vendor: "BrowserStack",
    vendorMark: "browserstack",
    title: "BrowserStack Automate for 1 year",
    about: "Test your site on 2,000+ real browsers and physical phones.",
    offer: "One year of Automate Mobile (1 parallel, 1 user).",
    retail: "$369", our: "$158", savings: "57% off",
    duration: "12 months",
    category: "testing", tone: "ink",
  },
  {
    id: "lambdatest",
    vendor: "LambdaTest",
    vendorMark: "lambdatest",
    title: "LambdaTest Live for 1 year",
    about: "Cross-browser testing on real machines and devices, live.",
    offer: "Twelve months of LambdaTest Live for $78.",
    retail: "$180", our: "$78", savings: "57% off",
    duration: "12 months",
    category: "testing", tone: "cobalt",
  },
  {
    id: "polypane",
    vendor: "Polypane",
    vendorMark: "polypane",
    title: "Polypane for 1 year",
    about: "A browser made for building responsive sites — many panes at once.",
    offer: "One year of the individual plan.",
    retail: "$90", our: "$40", savings: "56% off",
    duration: "12 months",
    category: "testing", tone: "accent",
  },

  /* ─────────────── Design ─────────────── */
  {
    id: "iconscout",
    vendor: "IconScout",
    vendorMark: "iconscout",
    title: "IconScout for 1 year",
    about: "5M+ icons, illustrations, 3D assets and Lottie animations.",
    offer: "Twelve months of access — 60 premium downloads per month.",
    retail: "$96", our: "$42", savings: "56% off",
    duration: "12 months",
    category: "design", tone: "accent",
  },
  {
    id: "icons8",
    vendor: "Icons8",
    vendorMark: "icons8",
    title: "Icons8 for 3 months",
    about: "Icons, photos, music and illustrations under one subscription.",
    offer: "Three months of unlimited Icons8 downloads.",
    retail: "$39", our: "$18", savings: "54% off",
    duration: "3 months",
    category: "design", tone: "moss",
  },
  {
    id: "bootstrapstudio",
    vendor: "Bootstrap Studio",
    vendorMark: "bootstrap",
    title: "Bootstrap Studio for 1 year",
    about: "Drag-and-drop desktop app for building Bootstrap sites.",
    offer: "Twelve months of the full Bootstrap Studio license.",
    retail: "$59", our: "$26", savings: "56% off",
    duration: "12 months",
    category: "design", tone: "ink",
  },

  /* ─────────────── Security ─────────────── */
  {
    id: "1password",
    vendor: "1Password",
    vendorMark: "1password",
    title: "1Password for 1 year",
    about: "Password manager with secure notes, dev tools and SSH agent built in.",
    offer: "Twelve months of 1Password, including 1Password Developer Tools.",
    retail: "$36", our: "$16", savings: "56% off",
    duration: "12 months",
    category: "security", tone: "cobalt",
  },
  {
    id: "dashlane",
    vendor: "Dashlane",
    vendorMark: "dashlane",
    title: "Dashlane Premium for 6 months",
    about: "Cloud-based password manager with built-in VPN.",
    offer: "Six months of Dashlane Premium.",
    retail: "$40", our: "$18", savings: "55% off",
    duration: "6 months",
    category: "security", tone: "moss",
  },

  /* ─────────────── Productivity ─────────────── */
  {
    id: "notion",
    vendor: "Notion",
    vendorMark: "notion",
    title: "Notion Plus + AI for 6 months",
    about: "Docs, wikis and project tracking in one app.",
    offer: "Six months of the Plus plan with extra AI responses included.",
    retail: "$60", our: "$26", savings: "57% off",
    duration: "6 months",
    category: "productivity", tone: "ink",
  },
  {
    id: "microsoft365",
    vendor: "Microsoft 365",
    vendorMark: "microsoft365",
    title: "Microsoft 365 Personal for 1 year",
    about: "Word, Excel, PowerPoint, Outlook plus 1TB OneDrive and Copilot.",
    offer: "Twelve months of Microsoft 365 Personal with Copilot in Word and Excel.",
    retail: "$70", our: "$30", savings: "57% off",
    duration: "12 months",
    category: "productivity", tone: "cobalt",
  },
];

export function getFeatured(): Product[] {
  return PRODUCTS.filter((p) => p.featured);
}

export function byCategory(cat: Category | "all"): Product[] {
  if (cat === "all") return PRODUCTS;
  return PRODUCTS.filter((p) => p.category === cat);
}

// Stack totals — used in the "what's in the pack" callout.
export const PACK_STATS = {
  count: PRODUCTS.length,
  retailTotal: PRODUCTS.reduce(
    (acc, p) => acc + parseInt(p.retail.replace(/[^0-9]/g, ""), 10),
    0
  ),
  ourTotal: PRODUCTS.reduce(
    (acc, p) => acc + parseInt(p.our.replace(/[^0-9]/g, ""), 10),
    0
  ),
};
