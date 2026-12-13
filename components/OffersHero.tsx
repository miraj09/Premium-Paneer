import { offersPage } from "@/src/data/content";
import Countdown from "./Countdown";
import Reveal from "./Reveal";

/**
 * OffersHero — top of the /offers page: headline, DD:HH:MM countdown and
 * the wedges photo with a sticker badge. Copy from `offersPage` in
 * src/data/content.ts; the offer itself is the Referral section below.
 */
export default function OffersHero() {
  return (
    <section className="overflow-hidden bg-butter py-16 sm:py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 lg:grid-cols-2">
        <div className="text-center lg:text-left">
          <Reveal>
            <p className="text-xs font-bold tracking-[0.22em] text-marigold-deep uppercase">
              {offersPage.eyebrow}
            </p>
            <h1 className="mt-4 font-display text-5xl leading-[0.98] font-black tracking-tight text-ink sm:text-7xl">
              {offersPage.title}
            </h1>
            <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-ink/75 sm:text-lg lg:mx-0">
              {offersPage.sub}
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="mt-8">
              <Countdown />
              <p className="mt-3 text-sm font-bold tracking-wide text-ink/70 uppercase">
                {offersPage.deadline}
              </p>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <div className="relative mx-auto w-full max-w-[440px]">
            <img
              src={offersPage.image}
              alt={offersPage.imageAlt}
              className="aspect-[4/5] w-full rotate-2 rounded-[2rem] border-2 border-ink object-cover shadow-[8px_8px_0_#14352a]"
            />
            <span className="absolute -bottom-4 left-4 -rotate-3 rounded-full border-2 border-ink bg-marigold px-4 py-2 text-xs font-bold tracking-wide text-ink uppercase shadow-[3px_3px_0_#1c1917] sm:left-6">
              {offersPage.sticker}
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
