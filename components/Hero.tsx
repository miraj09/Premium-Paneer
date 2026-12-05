"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { hero, site } from "@/src/data/content";
import Reveal from "./Reveal";

/**
 * Hero — kinetic Fraunces headline, hero photo in an arched frame
 * with scroll-linked parallax + slight rotation (the Nomlet-style
 * product moment), floating sticker badges, salt pills and stats.
 */
export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const photoY = useTransform(scrollYProgress, [0, 1], [0, 70]);
  const photoRotate = useTransform(scrollYProgress, [0, 1], [-3, 4]);

  return (
    <section id="top" ref={ref} className="overflow-hidden pt-14 pb-16 sm:pt-20 sm:pb-24">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 lg:grid-cols-[1.1fr_1fr]">
        <div>
          <p className="text-xs font-bold tracking-[0.22em] text-leaf uppercase">
            {hero.eyebrow}
          </p>
          <h1 className="mt-4 font-display text-[44px] leading-[0.95] font-black tracking-tight text-leaf sm:text-7xl lg:text-[84px]">
            {hero.lines.map((line, i) => (
              <span key={line.text} className="block overflow-hidden pb-1">
                <motion.span
                  className={`block ${line.italic ? "text-marigold italic" : ""}`}
                  initial={{ y: "110%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.7, delay: 0.1 + i * 0.12, ease: [0.22, 1, 0.36, 1] }}
                >
                  {line.text}
                </motion.span>
              </span>
            ))}
          </h1>
          <Reveal delay={0.25}>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-ink-soft">{hero.sub}</p>
            <p className="mt-3 text-sm font-bold text-leaf">
              <span className="text-marigold">●</span> {site.bangla}
            </p>
          </Reveal>
          <Reveal delay={0.35}>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#order"
                className="rounded-full bg-marigold px-7 py-3.5 text-base font-bold text-ink shadow-[4px_4px_0_#1c1917] transition hover:-translate-y-0.5 hover:bg-marigold-deep hover:text-white"
              >
                {hero.primaryCta}
              </a>
              <a
                href="#dishes"
                className="inline-flex items-center gap-2 rounded-full border-2 border-ink px-7 py-3.5 text-base font-bold text-ink transition hover:-translate-y-0.5 hover:bg-ink hover:text-cream"
              >
                {hero.secondaryCta}
                <ArrowDown size={18} />
              </a>
            </div>
            <div className="mt-6 flex flex-wrap gap-2">
              {hero.saltPills.map((pill) => (
                <span
                  key={pill}
                  className="rounded-full border border-ink/20 bg-white/60 px-3 py-1 text-xs font-bold text-ink-soft"
                >
                  {pill}
                </span>
              ))}
            </div>
          </Reveal>
          <Reveal delay={0.45}>
            <dl className="mt-10 grid max-w-lg grid-cols-3 gap-3 border-t-2 border-ink/10 pt-6 sm:gap-4">
              {hero.stats.map((stat) => (
                <div key={stat.label}>
                  <dt className="sr-only">{stat.label}</dt>
                  <dd className="font-display text-2xl font-black text-leaf sm:text-4xl">
                    {stat.value}
                  </dd>
                  <dd className="mt-1 text-[11px] font-bold tracking-wide text-ink-soft uppercase sm:text-xs">
                    {stat.label}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        {/* Photo with scroll parallax + rotation, sticker badges. */}
        <motion.div
          style={reduce ? undefined : { y: photoY, rotate: photoRotate }}
          className="relative mx-auto w-full max-w-[420px]"
        >
          <div className="overflow-hidden rounded-t-[999px] rounded-b-[2rem] border-2 border-ink shadow-[8px_8px_0_#14352a]">
            <img
              src={hero.image}
              alt={hero.imageAlt}
              className="aspect-[3/4] w-full object-cover"
              loading="eager"
            />
          </div>
          {hero.stickers.map((sticker, i) => (
            <span
              key={sticker.text}
              style={{ transform: `rotate(${sticker.rotate}deg)` }}
              className={`absolute rounded-full border-2 border-ink bg-cream px-3 py-1.5 text-[11px] font-bold tracking-wide whitespace-nowrap text-leaf uppercase shadow-[3px_3px_0_#1c1917] sm:px-4 sm:py-2 sm:text-xs ${
                i === 0 ? "-top-3 left-2 sm:-left-8" : i === 1 ? "top-1/3 right-2 sm:-right-6" : "-bottom-4 left-6"
              }`}
            >
              {sticker.text}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
