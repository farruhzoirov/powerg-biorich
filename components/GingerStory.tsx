"use client";

import Image from "next/image";
import { useLang } from "@/context/LangContext";
import { content } from "@/data/content";
import Link from "next/link";
import { gingerPage } from "@/data/ginger";
import { IconArrow } from "@/components/ui/Icons";
import { useParallax } from "@/hooks/useParallax";
import Reveal from "@/components/ui/Reveal";
import { IconSpark } from "@/components/ui/Icons";

export default function GingerStory() {
  const { locale, lp } = useLang();
  const c = content[locale].ginger;
  const g = gingerPage[locale];
  const story = [
    { title: g.historyTitle, text: g.historyText, img: "/images/brand/ginger-2.webp" },
    { title: g.habitatTitle, text: g.habitatText, img: "/images/brand/plantation.webp" },
    { title: g.qualityTitle, text: g.qualityText, img: "/images/brand/ginger-powder.webp" },
  ];
  const bg = useParallax<HTMLDivElement>(0.18);
  const fg = useParallax<HTMLDivElement>(-0.06);

  return (
    <section id="ginger" className="relative isolate overflow-hidden bg-navy-deep py-20 text-white sm:py-28">
      {/* Parallax plantation */}
      <div ref={bg} className="absolute inset-x-0 -top-24 -bottom-24 -z-10" style={{ transform: "translateY(calc(var(--py, 0) * 1px))" }}>
        <Image src="/images/brand/plantation.webp" alt="" fill sizes="100vw" className="object-cover opacity-35" />
      </div>
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-navy-deep via-navy-deep/70 to-navy-deep" />
      <div className="animate-blob absolute -left-20 top-1/3 -z-10 h-96 w-96 bg-[#7b3fe4]/30 blur-3xl" />

      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16">
        <div ref={fg} style={{ transform: "translateY(calc(var(--py, 0) * 1px))" }}>
          <Reveal variant="left" className="relative mb-10 lg:mb-0">
            <div className="absolute -inset-3 rounded-[2.4rem] bg-gradient-to-br from-brand/60 to-[#7b3fe4]/50 opacity-70 blur-xl" />
            <div className="relative aspect-[4/3.1] overflow-hidden rounded-[2rem] border border-white/20 shadow-pop">
              <Image src="/images/brand/ginger-1.webp" alt="Qora zanjabil" fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover transition-transform duration-[1200ms] hover:scale-105" />
            </div>
            <div className="animate-float absolute -bottom-6 -right-2 w-[46%] overflow-hidden rounded-2xl border-4 border-navy-deep shadow-pop sm:-right-6">
              <Image src="/images/brand/ginger-powder.webp" alt="" width={600} height={346} className="h-auto w-full" />
            </div>
          </Reveal>
        </div>

        <div>
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-brand backdrop-blur">
              <IconSpark className="h-4 w-4" />
              {c.badge}
            </span>
          </Reveal>
          <Reveal delay={100}>
            <h2 className="mt-5 font-display text-3xl font-bold leading-tight sm:text-4xl">{c.title}</h2>
          </Reveal>
          <Reveal delay={200}>
            <p className="mt-5 text-lg leading-relaxed text-white/75">{g.lead}</p>
          </Reveal>

          <div className="mt-8 grid gap-3 sm:grid-cols-3">
            {c.facts.map((f, i) => (
              <Reveal key={f.value} delay={300 + i * 110} variant="up">
                <div className="h-full rounded-2xl border border-white/15 bg-white/[0.07] p-4 backdrop-blur transition-colors hover:border-brand/60 hover:bg-white/10">
                  <p className="font-display text-xl font-bold text-brand">{f.value}</p>
                  <p className="mt-1.5 text-xs leading-snug text-white/70">{f.label}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={700} className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              href={lp("/ginger")}
              className="btn-shine group inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand px-7 py-4 text-base font-bold text-white dark:text-[#04210f] shadow-[0_14px_34px_-10px_var(--brand)] transition-all hover:-translate-y-1 hover:bg-brand-600 sm:w-auto"
            >
              {g.learnMore}
              <IconArrow className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </Link>
          </Reveal>
        </div>
      </div>

      {/* Full story: origin, habitat, quality */}
      <div className="mx-auto mt-16 grid max-w-7xl gap-5 px-4 sm:mt-20 sm:px-6 md:grid-cols-3">
        {story.map((b, i) => (
          <Reveal key={b.title} delay={i * 120} variant="up">
            <article className="group h-full overflow-hidden rounded-[1.8rem] border border-white/15 bg-white/[0.06] backdrop-blur transition-colors hover:border-brand/50">
              <div className="relative aspect-[16/8] overflow-hidden md:aspect-[16/10]">
                <Image src={b.img} alt="" fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover transition-transform duration-[1200ms] group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/70 to-transparent" />
                <span className="absolute left-4 top-4 grid h-9 w-9 place-items-center rounded-full bg-brand font-display text-sm font-bold text-white dark:text-[#04210f]">
                  {i + 1}
                </span>
              </div>
              <div className="p-5 sm:p-6">
                <h3 className="font-display text-xl font-bold">{b.title}</h3>
                <p className="mt-3 text-[0.95rem] leading-relaxed text-white/75">{b.text}</p>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
