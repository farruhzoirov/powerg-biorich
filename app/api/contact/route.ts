import { parseContact, type ContactValue } from "@/lib/contact";

/**
 * Contact form → Telegram bot.
 * Needs TELEGRAM_BOT_TOKEN and TELEGRAM_CHAT_ID in the server env (.env.local); the token never reaches the browser.
 * TELEGRAM_CHAT_ID may list several recipients, comma-separated: every one gets the request.
 */

const LIMITS = { name: 100, phone: 40, message: 2000 } as const;

function clean(v: unknown, max: number): string {
  return typeof v === "string" ? v.trim().slice(0, max) : "";
}

function escapeHtml(s: string): string {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

/** dd.mm.yyyy, HH:MM in Tashkent time. */
function tashkentTime(date = new Date()): string {
  const p = Object.fromEntries(
    new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Tashkent",
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    })
      .formatToParts(date)
      .map((x) => [x.type, x.value]),
  );
  return `${p.day}.${p.month}.${p.year}, ${p.hour}:${p.minute}`;
}

const RULE = "━━━━━━━━━━━━━━━";

/** Telegram HTML message, Cyrillic Uzbek. Phone is in <code> so it copies with one tap; a username is a tappable link. */
function formatMessage({ name, contact, message }: { name: string; contact: ContactValue; message: string }): string {
  const lines = [
    "🌿 <b>ЯНГИ МУРОЖААТ</b>",
    "<i>Power-G Bio Rich сайтидан</i>",
    RULE,
    `👤 <b>Исм:</b>  ${escapeHtml(name)}`,
    contact.kind === "phone"
      ? `📞 <b>Телефон:</b>  <code>${escapeHtml(contact.display)}</code>`
      : `✈️ <b>Telegram:</b>  <a href="https://t.me/${contact.username}">${escapeHtml(contact.display)}</a>`,
  ];
  if (message) {
    lines.push("", "💬 <b>Хабар:</b>", `<blockquote>${escapeHtml(message)}</blockquote>`);
  }
  lines.push(RULE, `🕒 ${tashkentTime()} (Тошкент вақти)`);
  return lines.join("\n");
}

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: "bad_json" }, { status: 400 });
  }

  // Honeypot: real users never fill the hidden "website" field.
  if (clean(body.website, 200)) return Response.json({ ok: true });

  const name = clean(body.name, LIMITS.name);
  const phone = clean(body.phone, LIMITS.phone);
  const message = clean(body.message, LIMITS.message);
  const contact = parseContact(phone);
  if (!name || !contact) {
    return Response.json({ ok: false, error: "invalid" }, { status: 400 });
  }

  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatIds = (process.env.TELEGRAM_CHAT_ID ?? "")
    .split(",")
    .map((id) => id.trim())
    .filter(Boolean);
  if (!token || chatIds.length === 0) {
    console.error("[contact] TELEGRAM_BOT_TOKEN / TELEGRAM_CHAT_ID is not set");
    return Response.json({ ok: false, error: "not_configured" }, { status: 500 });
  }

  const text = formatMessage({ name, contact, message });

  const results = await Promise.all(
    chatIds.map(async (chatId) => {
      const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ chat_id: chatId, text, parse_mode: "HTML", disable_web_page_preview: true }),
      }).catch(() => null);
      if (!res?.ok) {
        console.error(`[contact] Telegram sendMessage failed for chat ${chatId}`, res?.status, await res?.text().catch(() => ""));
      }
      return Boolean(res?.ok);
    }),
  );

  // The visitor's request counts as delivered if at least one recipient got it.
  const delivered = results.filter(Boolean).length;
  if (delivered === 0) {
    return Response.json({ ok: false, error: "telegram_failed" }, { status: 502 });
  }
  return Response.json({ ok: true, delivered, total: chatIds.length });
}
