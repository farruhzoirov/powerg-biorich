"use client";

import Image from "next/image";
import Link from "next/link";
import { useLang } from "@/context/LangContext";
import { content } from "@/data/content";
import Reveal from "@/components/ui/Reveal";
import { IconArrow } from "@/components/ui/Icons";

const CHIP_LOGOS = ["/images/brand/badge-halal.webp", "/images/brand/badge-gmp.webp", "/images/brand/badge-haccp.webp"];

export default function Hero() {
  const { locale, lp } = useLang();
  const c = content[locale].hero;

  return (
    <section id="home" className="relative isolate overflow-hidden pb-10 pt-24 sm:pt-32 lg:pb-24 lg:pt-36">
      {/* Backdrop */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-[#e9faf1] via-bg to-bg dark:from-[#0a2230] dark:via-bg dark:to-bg" />
      <div className="animate-blob absolute -left-24 top-10 -z-10 h-[420px] w-[420px] bg-brand/25 blur-3xl" />
      <div className="animate-blob absolute -right-20 top-40 -z-10 h-[460px] w-[460px] bg-[#2a6bff]/20 blur-3xl [animation-delay:-6s]" />
      <div
        className="absolute inset-0 -z-10 opacity-[0.5] dark:opacity-[0.25]"
        style={{
          backgroundImage: "radial-gradient(var(--line) 1.2px, transparent 1.2px)",
          backgroundSize: "26px 26px",
          maskImage: "radial-gradient(ellipse 70% 60% at 50% 30%, #000 20%, transparent 75%)",
          WebkitMaskImage: "radial-gradient(ellipse 70% 60% at 50% 30%, #000 20%, transparent 75%)",
        }}
      />

      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1fr_1.15fr] lg:gap-14">
        {/* Copy */}
        <div className="relative z-10">
          <Reveal eager variant="blur" delay={120}>
            <h1 className="max-w-[36rem] text-balance font-display text-[clamp(1.6rem,2.3vw,2rem)] font-bold leading-[1.2] tracking-tight text-heading">
              {c.titleA} <span className="text-gradient">{c.titleB}</span>
            </h1>
          </Reveal>

          <Reveal eager delay={260}>
            <p className="mt-5 max-w-[36rem] text-balance text-base leading-relaxed text-[#2f4163] dark:text-muted sm:text-lg">{c.subtitle}</p>
          </Reveal>

          <Reveal eager delay={380} className="mt-8 grid gap-3 sm:flex sm:flex-wrap sm:items-center">
            <Link
              href={lp("/#products")}
              className="btn-shine group inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand px-7 py-4 text-sm font-bold text-white dark:text-[#04210f] shadow-[0_14px_34px_-10px_var(--brand)] transition-all hover:-translate-y-1 hover:bg-brand-600 sm:w-auto sm:text-base"
            >
              {c.cta}
              <IconArrow className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              href={lp("/#about")}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border-2 border-line bg-surface px-7 py-4 text-sm font-bold text-heading transition-all hover:-translate-y-1 hover:border-brand/50 hover:shadow-card sm:w-auto sm:text-base"
            >
              {c.ctaSecondary}
            </Link>
          </Reveal>

          <Reveal eager delay={500} className="mt-7 grid grid-cols-3 gap-2.5 sm:mt-8 sm:flex sm:flex-wrap sm:gap-3">
            {c.chips.map((chip, i) => (
              <span key={chip} className="flex flex-col items-center gap-1.5 rounded-2xl border border-line bg-surface px-2 py-3 text-center text-xs font-bold text-heading shadow-card sm:flex-row sm:gap-2.5 sm:rounded-full sm:py-1.5 sm:pl-1.5 sm:pr-4 sm:text-left sm:text-sm">
                <span className="relative block h-11 w-11 shrink-0 overflow-hidden rounded-full bg-white ring-1 ring-black/5 sm:h-9 sm:w-9">
                  <Image src={CHIP_LOGOS[i]} alt="" fill sizes="36px" className="object-contain p-0.5" />
                </span>
                {chip}
              </span>
            ))}
          </Reveal>
        </div>

        {/* Visual: Uzbekistan × Malaysia (cover of the company presentation) */}
        <Reveal eager variant="zoom" delay={200} className="relative mx-auto w-full max-w-[680px]">
          <div className="absolute -inset-4 rounded-[2.8rem] bg-gradient-to-br from-brand/35 via-transparent to-[#2a6bff]/30 blur-2xl" />
          <div
            className="group relative aspect-[1600/1132] overflow-hidden rounded-[2rem] border border-white/60 shadow-pop dark:border-white/10"
          >
            <Image
              src="/images/brand/hero-skyline.webp"
              alt="Toshkent va Kuala-Lumpur"
              fill
              priority
              sizes="(max-width: 1024px) calc(100vw - 32px), 680px"
              className="object-cover transition-transform duration-[1600ms] ease-out group-hover:scale-[1.04]"
            />
            {/* logo inside the glass arch */}
            <div className="absolute left-1/2 top-[19%] grid aspect-square w-[25%] -translate-x-1/2 place-items-center rounded-full bg-white/55 p-[3%] shadow-[0_10px_40px_-10px_rgba(10,40,90,.35)] ring-1 ring-white/80 backdrop-blur-md">
              <Image src="/images/logo-navy.webp" alt="Power-G Bio Rich" width={272} height={230} className="h-auto w-[92%]" />
            </div>
            {/* caption pill */}
            <div className="absolute inset-x-0 bottom-[5%] flex justify-center px-4">
              <span className="inline-flex items-center gap-2.5 rounded-full border border-white/70 bg-white/75 px-4 py-2 font-display text-xs font-bold text-navy shadow-card backdrop-blur-md sm:px-5 sm:py-2.5 sm:text-sm">
                <span className="h-2 w-2 rounded-full bg-brand" />
                {c.visualCaption}
              </span>
            </div>
            <div className="pointer-events-none absolute inset-0 rounded-[2rem] ring-1 ring-inset ring-white/40" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
