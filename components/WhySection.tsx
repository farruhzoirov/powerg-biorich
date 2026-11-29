"use client";

import Image from "next/image";
import { useLang } from "@/context/LangContext";
import { content } from "@/data/content";
import Reveal from "@/components/ui/Reveal";
import { IconLeaf } from "@/components/ui/Icons";

export default function WhySection() {
  const { locale } = useLang();
  const c = content[locale].why;

  return (
    <section id="why" className="relative overflow-hidden py-10 sm:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        {/* Answer */}
        <Reveal className="relative overflow-hidden rounded-[2rem] bg-navy p-8 text-white shadow-pop sm:p-12">
          <Image
            src="/images/brand/hands.webp"
            alt=""
            fill
            sizes="100vw"
            className="object-cover object-right opacity-30 mix-blend-luminosity"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/85 to-navy/20" />
          <div className="relative grid items-center gap-6 lg:grid-cols-[auto_1fr]">
            <span className="grid h-16 w-16 place-items-center rounded-2xl bg-brand text-white dark:text-[#04210f] shadow-[0_10px_30px_-8px_var(--brand)]">
              <IconLeaf className="h-8 w-8" />
            </span>
            <div className="max-w-3xl">
              <h3 className="font-display text-2xl font-bold sm:text-3xl">{c.answerTitle}</h3>
              <p className="mt-3 text-base leading-relaxed text-white/80 sm:text-lg">{c.answerText}</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
