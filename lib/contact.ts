/**
 * One rule for the contact field, shared by the form (live hint) and the API route (final check):
 * the visitor may type either a phone number or a Telegram username.
 */

export type ContactValue =
  | { kind: "phone"; display: string; digits: string }
  | { kind: "telegram"; display: string; username: string };

/** Telegram usernames: 5–32 chars, latin letters, digits, underscore; starts with a letter; no trailing/double underscore. */
const TELEGRAM_RE = /^@?([a-zA-Z](?:[a-zA-Z0-9]|_(?!_)){3,30}[a-zA-Z0-9])$/;
/** Also accept a pasted link: t.me/name or https://t.me/name */
const TELEGRAM_LINK_RE = /^(?:https?:\/\/)?(?:t\.me|telegram\.me)\/([a-zA-Z0-9_]{5,32})\/?$/i;
/** Phone: digits with optional +, spaces, dashes, dots, parentheses. */
const PHONE_CHARS_RE = /^\+?[\d\s\-().]{7,22}$/;

function formatUz(d: string): string {
  return `+998 ${d.slice(3, 5)} ${d.slice(5, 8)} ${d.slice(8, 10)} ${d.slice(10)}`;
}

/** Returns the normalized contact, or null if it is neither a valid phone nor a valid Telegram username. */
export function parseContact(raw: string): ContactValue | null {
  const v = raw.trim();
  if (!v) return null;

  const link = v.match(TELEGRAM_LINK_RE);
  const tg = link ? link[1].match(TELEGRAM_RE) : v.match(TELEGRAM_RE);
  // "@" or any letter means the visitor is typing a username, not a phone.
  if (tg && (v.startsWith("@") || link || /[a-zA-Z]/.test(v))) {
    return { kind: "telegram", display: `@${tg[1]}`, username: tg[1] };
  }

  if (PHONE_CHARS_RE.test(v)) {
    let d = v.replace(/\D/g, "");
    if (d.length === 9) d = "998" + d; // local Uzbek number: 90 944 69 12
    if (d.length === 12 && d.startsWith("998")) return { kind: "phone", display: formatUz(d), digits: d };
    // other countries: E.164 allows 8–15 digits
    if (v.startsWith("+") && d.length >= 8 && d.length <= 15) return { kind: "phone", display: `+${d}`, digits: d };
  }
  return null;
}

/** Live hint while typing: which kind the input looks like so far. */
export function guessContactKind(raw: string): "phone" | "telegram" | null {
  const v = raw.trim();
  if (!v) return null;
  if (v.startsWith("@") || /[a-zA-Z]/.test(v)) return "telegram";
  return "phone";
}
