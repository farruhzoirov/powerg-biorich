"use client";

import { useState } from "react";
import { useLang } from "@/context/LangContext";
import Reveal from "@/components/ui/Reveal";
import { IconCheck, IconClock, IconPhone, IconPin, IconTelegram } from "@/components/ui/Icons";
import { guessContactKind, parseContact } from "@/lib/contact";

const PHONE = "+998909446912";
const TELEGRAM = "aybekbekjanov";

/** Info card: a link when it has an href (phone, Telegram), a plain box otherwise. */
function Card({ href, className, children }: { href?: string; className: string; children: React.ReactNode }) {
  if (!href) return <div className={className}>{children}</div>;
  const external = href.startsWith("http");
  return (
    <a href={href} className={className} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
      {children}
    </a>
  );
}

export default function ContactSection() {
  const { t } = useLang();
  const [form, setForm] = useState({ name: "", phone: "", message: "", website: "" });
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [contactTouched, setContactTouched] = useState(false);
  const contact = parseContact(form.phone);
  const contactKind = contact?.kind ?? guessContactKind(form.phone);
  const contactError = contactTouched && !contact;

  // Sends the request to /api/contact, which forwards it to the Telegram bot.
  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!contact) {
      setContactTouched(true);
      document.getElementById("c-phone")?.focus();
      return;
    }
    setLoading(true);
    setStatus("idle");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error(String(res.status));
      setStatus("success");
      setForm({ name: "", phone: "", message: "", website: "" });
      setContactTouched(false);
      setTimeout(() => setStatus("idle"), 6000);
    } catch {
      setStatus("error");
    } finally {
      setLoading(false);
    }
  }

  const info = [
    { Icon: IconPhone, label: t.contact.infoPhone, value: "+998 90 944 69 12", href: `tel:${PHONE}` },
    { Icon: IconTelegram, label: t.contact.infoTelegram, value: `@${TELEGRAM}`, href: `https://t.me/${TELEGRAM}` },
    { Icon: IconPin, label: t.contact.infoLocation, value: t.contact.locationValue },
    { Icon: IconClock, label: t.contact.infoHours, value: t.contact.hoursValue },
  ];

  const field =
    "peer w-full rounded-2xl border border-line bg-surface-2 px-4 pb-2.5 pt-6 text-[15px] font-medium text-ink outline-none transition-all placeholder-transparent focus:border-brand focus:bg-surface focus:ring-4 focus:ring-brand/15";
  const lbl =
    "pointer-events-none absolute left-4 top-4 origin-left text-sm font-semibold text-muted transition-all peer-focus:top-2 peer-focus:scale-[0.8] peer-focus:text-brand-600 peer-[:not(:placeholder-shown)]:top-2 peer-[:not(:placeholder-shown)]:scale-[0.8]";

  return (
    <section id="contact" className="relative overflow-hidden bg-bg-alt py-12 sm:py-20 lg:py-28">
      <div className="animate-blob absolute -left-24 bottom-0 h-80 w-80 bg-brand/15 blur-3xl" />
      <div className="relative mx-auto grid max-w-7xl items-start gap-10 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-stretch lg:gap-16">
        <div className="flex flex-col">
          <Reveal>
            <span className="inline-block rounded-full bg-brand/15 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-brand-600 dark:text-brand">
              {t.contact.badge}
            </span>
          </Reveal>
          <Reveal delay={100}>
            <h2 className="mt-5 font-display text-3xl font-bold leading-tight text-heading sm:text-4xl">{t.contact.title}</h2>
          </Reveal>
          <Reveal delay={200}>
            <p className="mt-4 text-lg text-muted">{t.contact.subtitle}</p>
          </Reveal>

          <ul className="mt-8 grid flex-1 content-end gap-3">
            {info.map(({ Icon, label, value, href }, i) => (
              <Reveal as="li" key={label} delay={250 + i * 80} variant="left">
                <Card href={href} className="group flex items-center gap-4 rounded-2xl border border-line bg-surface p-4 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-brand/50">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-brand/15 text-brand-600 transition-all duration-300 group-hover:bg-brand group-hover:text-white dark:text-brand dark:group-hover:text-[#04210f]">
                    <Icon className="h-6 w-6" />
                  </span>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-muted">{label}</p>
                    <p className="font-semibold text-heading">{value}</p>
                  </div>
                </Card>
              </Reveal>
            ))}
          </ul>
        </div>

        <Reveal variant="right" delay={150} className="h-full">
          <form onSubmit={handleSubmit} className="relative flex h-full flex-col rounded-[2rem] border border-line bg-surface p-6 shadow-pop sm:p-9">
            <div className="flex flex-1 flex-col gap-4">
              <div className="relative">
                <input id="c-name" required placeholder=" " value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className={field} />
                <label htmlFor="c-name" className={lbl}>{t.contact.labelName}</label>
              </div>
              <div className="relative">
                <input
                  id="c-phone"
                  required
                  type="text"
                  inputMode={contactKind === "telegram" ? "text" : "tel"}
                  autoComplete="tel"
                  autoCapitalize="off"
                  spellCheck={false}
                  placeholder=" "
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  onBlur={() => form.phone && setContactTouched(true)}
                  aria-invalid={contactError}
                  aria-describedby="c-phone-hint"
                  className={`${field} pr-12 ${contactError ? "!border-red-500 !ring-red-500/15" : ""}`}
                />
                <label htmlFor="c-phone" className={lbl}>{t.contact.labelPhone}</label>
                {contactKind && (
                  <span
                    className={`pointer-events-none absolute right-4 top-1/2 grid h-7 w-7 -translate-y-1/2 place-items-center rounded-full ${contact ? "bg-brand/15 text-brand-600 dark:text-brand" : "bg-surface text-muted"}`}
                    title={contactKind === "telegram" ? t.contact.contactIsTelegram : t.contact.contactIsPhone}
                  >
                    {contactKind === "telegram" ? <IconTelegram className="h-4 w-4" /> : <IconPhone className="h-4 w-4" />}
                  </span>
                )}
              </div>
              <p id="c-phone-hint" className={`-mt-2 px-1 text-xs font-medium ${contactError ? "text-red-600 dark:text-red-400" : "text-muted"}`}>
                {contactError ? t.contact.contactInvalid : contact ? `${contactKind === "telegram" ? t.contact.contactIsTelegram : t.contact.contactIsPhone}: ${contact.display}` : t.contact.contactHint}
              </p>
              <div className="relative flex flex-1 flex-col">
                <textarea id="c-msg" rows={4} placeholder=" " value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className={`${field} min-h-[8rem] flex-1 resize-none`} />
                <label htmlFor="c-msg" className={lbl}>{t.contact.labelMessage}</label>
              </div>
              {/* honeypot — hidden from people, bots fill it */}
              <input
                type="text"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                value={form.website}
                onChange={(e) => setForm({ ...form, website: e.target.value })}
                className="absolute -left-[9999px] h-0 w-0 opacity-0"
              />
              <button
                type="submit"
                disabled={loading}
                className="btn-shine mt-1 inline-flex items-center justify-center gap-2 rounded-full bg-brand px-8 py-4 text-base font-bold text-white dark:text-[#04210f] shadow-[0_14px_34px_-10px_var(--brand)] transition-all hover:-translate-y-1 hover:bg-brand-600 disabled:opacity-70"
              >
                {loading ? (
                  <span className="h-5 w-5 animate-spin rounded-full border-2 border-white/30 border-t-white dark:border-[#04210f]/30 dark:border-t-[#04210f]" />
                ) : (
                  t.contact.submit
                )}
              </button>
              <div
                className={`grid transition-all duration-500 ${status !== "idle" ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
                aria-live="polite"
              >
                <div className="overflow-hidden">
                  {status === "error" ? (
                    <p className="flex items-center gap-3 rounded-2xl bg-red-500/10 p-4 text-sm font-semibold text-heading">
                      <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-red-500 font-bold text-white">!</span>
                      <span>
                        {t.contact.errorMsg}{" "}
                        <a href={`https://t.me/${TELEGRAM}`} target="_blank" rel="noopener noreferrer" className="text-brand-600 underline dark:text-brand">
                          @{TELEGRAM}
                        </a>
                      </span>
                    </p>
                  ) : (
                    <p className="flex items-center gap-3 rounded-2xl bg-brand/15 p-4 text-sm font-semibold text-heading">
                      <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-brand text-white dark:text-[#04210f]">
                        <IconCheck className="h-4 w-4" />
                      </span>
                      {t.contact.successMsg}
                    </p>
                  )}
                </div>
              </div>
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
