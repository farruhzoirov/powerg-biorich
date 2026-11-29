"use client";

import Image from "next/image";
import Link from "next/link";
import { useLang } from "@/context/LangContext";
import { content } from "@/data/content";
import { products } from "@/data/products";

export default function Footer() {
  const { t, locale, lp } = useLang();
  const n = content[locale].nav;

  const navLinks = [
    { label: n.home, href: lp("/") },
    { label: n.products, href: lp("/#products") },
    { label: n.ginger, href: lp("/ginger") },
    { label: n.about, href: lp("/#about") },
    { label: n.certs, href: lp("/#certs") },
    { label: n.contact, href: lp("/#contact") },
  ];

  return (
    <footer className="relative overflow-hidden bg-navy-deep text-white/80">
      <div className="animate-blob absolute -right-24 -top-24 h-72 w-72 bg-brand/15 blur-3xl" />
      <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <div className="grid gap-10 md:grid-cols-[1.3fr_1fr_1.2fr]">
          <div>
            <Image src="/images/logo-tight.webp" alt="Power-G Bio Rich" width={272} height={230} className="mb-4 h-24 w-auto" />
            <p className="max-w-xs text-sm leading-relaxed">{t.footer.tagline}</p>
            <div className="mt-5 flex flex-wrap gap-2">
              {content[locale].hero.chips.map((c, i) => (
                <span key={c} className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 py-1 pl-1 pr-3.5 text-xs font-bold text-white/90">
                  <span className="relative block h-8 w-8 overflow-hidden rounded-full bg-white">
                    <Image src={["/images/brand/badge-halal.webp", "/images/brand/badge-gmp.webp", "/images/brand/badge-haccp.webp"][i]} alt="" fill sizes="32px" className="object-contain p-0.5" />
                  </span>
                  {c}
                </span>
              ))}
            </div>
          </div>

          <div>
            <h3 className="mb-4 font-display text-sm font-bold uppercase tracking-wider text-white">{t.footer.quickLinks}</h3>
            <ul className="grid gap-2.5">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-sm transition-all duration-200 hover:translate-x-1 hover:text-brand">{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 font-display text-sm font-bold uppercase tracking-wider text-white">{t.nav.products}</h3>
            <ul className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 md:grid-cols-1">
              {products.slice(0, 6).map((p) => (
                <li key={p.id}>
                  <Link href={lp(`/products/${p.id}`)} className="line-clamp-1 text-sm transition-all duration-200 hover:translate-x-1 hover:text-brand">{p.name[locale]}</Link>
                </li>
              ))}
              {products.length > 6 && (
                <li>
                  <Link href={lp("/#products")} className="inline-flex items-center gap-1.5 text-sm font-bold text-brand transition-all duration-200 hover:translate-x-1">
                    {{ uz: `Yana ${products.length - 6} ta mahsulot`, ru: `Ещё ${products.length - 6} продукта`, en: `${products.length - 6} more products` }[locale]}
                    <span aria-hidden>…</span>
                  </Link>
                </li>
              )}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-white/70 sm:flex-row">
          <span>{t.footer.rights}</span>
          <span className="font-bold tracking-wider text-brand">HALOLLIK · SIFAT · NATIJA</span>
        </div>
      </div>
    </footer>
  );
}
