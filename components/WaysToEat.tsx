import { ways } from "@/src/data/content";
import Reveal from "./Reveal";

/** WaysToEat — four ways to eat paneer, each with its own photo. */
export default function WaysToEat() {
  return (
    <section id="how-to-eat" className="py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal>
          <p className="text-xs font-bold tracking-[0.22em] text-leaf uppercase">
            {ways.eyebrow}
          </p>
          <h2 className="mt-4 max-w-2xl font-display text-4xl leading-[1.02] font-black tracking-tight text-leaf sm:text-5xl">
            {ways.title}
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {ways.items.map((way, i) => (
            <Reveal key={way.id} delay={i * 0.08}>
              <article className="group overflow-hidden rounded-[2rem] border-2 border-ink bg-white/50 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[6px_6px_0_#14352a]">
                <div className="overflow-hidden">
                  <img
                    src={way.image}
                    alt={way.name}
                    loading="lazy"
                    className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-6">
                  <h3 className="font-display text-2xl font-black tracking-tight text-leaf">
                    {way.name}
                  </h3>
                  <p className="mt-2 leading-relaxed text-ink-soft">{way.description}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
