import { Hand, Milk, Sparkles } from "lucide-react";
import { why } from "@/src/data/content";
import Reveal from "./Reveal";

const icons = {
  milk: Milk,
  hand: Hand,
  salt: Sparkles,
} as const;

/** WhyPremium — three reasons, with the hand-held paneer photo. */
export default function WhyPremium() {
  return (
    <section id="why" className="overflow-hidden py-16 sm:py-28">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 lg:grid-cols-2">
        <Reveal>
          <p className="text-xs font-bold tracking-[0.22em] text-leaf uppercase">
            {why.eyebrow}
          </p>
          <h2 className="mt-4 font-display text-4xl leading-[1.02] font-black tracking-tight text-leaf sm:text-5xl">
            {why.title}
          </h2>
          <ul className="mt-10 space-y-7">
            {why.items.map((item) => {
              const Icon = icons[item.icon as keyof typeof icons];
              return (
                <li key={item.title} className="flex gap-5">
                  <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border-2 border-ink bg-marigold text-ink shadow-[3px_3px_0_#1c1917]">
                    <Icon size={26} strokeWidth={2.2} />
                  </span>
                  <div>
                    <h3 className="font-display text-2xl font-black tracking-tight text-leaf">
                      {item.title}
                    </h3>
                    <p className="mt-1 leading-relaxed text-ink-soft">{item.description}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="relative mx-auto w-full max-w-[440px]">
            <img
              src={why.image}
              alt={why.imageAlt}
              loading="lazy"
              className="aspect-[3/4] w-full rotate-2 rounded-[2rem] border-2 border-ink object-cover shadow-[8px_8px_0_#14352a]"
            />
            <span className="absolute -bottom-4 left-6 -rotate-3 rounded-full border-2 border-ink bg-cream px-4 py-2 text-xs font-bold tracking-wide text-leaf uppercase shadow-[3px_3px_0_#1c1917]">
              One block, every day
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
