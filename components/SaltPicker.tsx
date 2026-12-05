"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { salt } from "@/src/data/content";
import Reveal from "./Reveal";

/**
 * SaltPicker — Low / Medium / High. Tap a card to select it; the
 * active card turns dark green and shows its description. The bars
 * show how salty each level is (1 of 3, 2 of 3, 3 of 3).
 */
export default function SaltPicker() {
  const [activeId, setActiveId] = useState("medium");
  const active = salt.levels.find((l) => l.id === activeId) ?? salt.levels[1];

  return (
    <section id="salt" className="overflow-hidden bg-butter py-16 sm:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal>
          <p className="text-xs font-bold tracking-[0.22em] text-leaf uppercase">
            {salt.eyebrow}
          </p>
          <h2 className="mt-4 font-display text-4xl leading-[1.02] font-black tracking-tight text-leaf sm:text-5xl">
            {salt.title}
          </h2>
          <p className="mt-4 max-w-xl text-lg leading-relaxed text-ink-soft">{salt.sub}</p>
        </Reveal>

        <div className="mt-12 grid gap-5 md:grid-cols-3" role="radiogroup" aria-label="Salt level">
          {salt.levels.map((level, index) => {
            const isActive = level.id === activeId;
            return (
              <button
                key={level.id}
                type="button"
                role="radio"
                aria-checked={isActive}
                onClick={() => setActiveId(level.id)}
                className={`rounded-[2rem] border-2 p-7 text-left transition-all duration-300 ${
                  isActive
                    ? "scale-[1.02] border-ink bg-leaf text-cream shadow-[6px_6px_0_#1c1917]"
                    : "border-ink/15 bg-cream text-ink hover:-translate-y-1 hover:border-ink/40"
                }`}
              >
                <span className="flex items-center justify-between">
                  <span className="font-display text-3xl font-black tracking-tight">
                    {level.name}
                  </span>
                  <span
                    className={`flex h-8 w-8 items-center justify-center rounded-full border-2 ${
                      isActive ? "border-marigold bg-marigold text-ink" : "border-ink/20 text-transparent"
                    }`}
                    aria-hidden="true"
                  >
                    <Check size={18} strokeWidth={3} />
                  </span>
                </span>
                {/* Salt meter: 1, 2 or 3 filled bars. */}
                <span className="mt-5 flex gap-1.5" aria-hidden="true">
                  {[0, 1, 2].map((bar) => (
                    <span
                      key={bar}
                      className={`h-2 w-10 rounded-full ${
                        bar <= index
                          ? "bg-marigold"
                          : isActive
                            ? "bg-cream/25"
                            : "bg-ink/15"
                      }`}
                    />
                  ))}
                </span>
                <span
                  className={`mt-5 block text-sm font-bold tracking-wide uppercase ${
                    isActive ? "text-marigold" : "text-leaf"
                  }`}
                >
                  {level.bestFor}
                </span>
                {isActive && (
                  <motion.span
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                    className="mt-3 block leading-relaxed text-cream/85"
                  >
                    {level.description}
                  </motion.span>
                )}
              </button>
            );
          })}
        </div>

        <Reveal delay={0.1}>
          <p className="mt-8 text-center text-sm font-bold text-ink-soft">
            Your pick: <span className="text-leaf">{active.name}</span> — just tell us when
            you order.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
