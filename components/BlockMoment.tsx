"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { block } from "@/src/data/content";
import Reveal from "./Reveal";

/**
 * The Block — the Nomlet-style scroll moment. The paneer texture
 * photo turns and grows as you scroll; then the melt photo sweeps
 * across the screen with a clip-path reveal ("…and then it melts").
 */
export default function BlockMoment() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const rotate = useTransform(scrollYProgress, [0, 1], [-8, 8]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);

  return (
    <section className="overflow-hidden py-16 sm:py-28">
      <div ref={ref} className="mx-auto max-w-6xl px-5">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <p className="text-xs font-bold tracking-[0.22em] text-leaf uppercase">
              {block.eyebrow}
            </p>
            <h2 className="mt-4 font-display text-4xl leading-[1.02] font-black tracking-tight text-leaf sm:text-5xl">
              {block.title}
            </h2>
            <p className="mt-5 max-w-lg text-lg leading-relaxed text-ink-soft">{block.body}</p>
            <div className="mt-8 flex items-center gap-4">
              <img
                src={block.secondImage}
                alt={block.secondImageAlt}
                loading="lazy"
                className="h-24 w-24 -rotate-3 rounded-2xl border-2 border-ink object-cover shadow-[4px_4px_0_#1c1917]"
              />
              <p className="max-w-[220px] text-sm leading-snug font-bold text-leaf">
                Three wheels, one block, zero shortcuts.
              </p>
            </div>
          </Reveal>

          <motion.div
            style={reduce ? undefined : { rotate, scale }}
            className="relative mx-auto w-full max-w-[480px]"
          >
            <img
              src={block.image}
              alt={block.imageAlt}
              loading="lazy"
              className="aspect-[4/5] w-full rounded-[2rem] border-2 border-ink object-cover shadow-[8px_8px_0_#14352a]"
            />
            <span className="absolute -bottom-4 right-6 rotate-3 rounded-full border-2 border-ink bg-marigold px-4 py-2 text-xs font-bold tracking-wide text-ink uppercase shadow-[3px_3px_0_#1c1917]">
              Pressed fresh
            </span>
          </motion.div>
        </div>

        {/* Melt reveal — the paneer "pours" across the screen. */}
        <Reveal className="mt-20">
          <div className="relative overflow-hidden rounded-[2rem] border-2 border-ink">
            {reduce ? (
              <img
                src={block.meltImage}
                alt={block.meltImageAlt}
                loading="lazy"
                className="aspect-[16/9] w-full object-cover sm:aspect-[21/9]"
              />
            ) : (
              <motion.img
                src={block.meltImage}
                alt={block.meltImageAlt}
                loading="lazy"
                className="aspect-[16/9] w-full object-cover sm:aspect-[21/9]"
                initial={{ clipPath: "inset(0 100% 0 0)" }}
                whileInView={{ clipPath: "inset(0 0% 0 0)" }}
                viewport={{ once: true, margin: "-120px" }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              />
            )}
            <p className="absolute bottom-3 left-3 rounded-full bg-ink/85 px-4 py-2 font-display text-base font-black text-cream italic sm:bottom-5 sm:left-5 sm:px-5 sm:py-2.5 sm:text-2xl">
              {block.meltCaption}
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
