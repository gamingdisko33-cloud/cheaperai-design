// Single source of truth for the contact links used on perks.
// All perks are limited & hand-fulfilled — devs DM us, we hand over the code.

export const CONTACT = {
  telegram: {
    url: "https://t.me/cogitosk",
    handle: "t.me/cogitosk",
    short: "cogitosk",
  },
  x: {
    url: "https://x.com/asutoosh",
    handle: "x.com/asutoosh",
    short: "@asutoosh",
  },
} as const;

// Pre-fills a message body suitable for opening Telegram with the perk
// the developer wants to claim.
export function telegramClaimUrl(perk?: string) {
  if (!perk) return CONTACT.telegram.url;
  // Telegram doesn't support pre-filled DM text reliably across clients.
  // We just open the chat — the user types from there.
  return CONTACT.telegram.url;
}

// X/Twitter intent-to-DM is unreliable too; we just open the profile.
export function xClaimUrl(perk?: string) {
  if (!perk) return CONTACT.x.url;
  return CONTACT.x.url;
}
