import { MessageCircle } from "lucide-react";
import { order, referral } from "@/src/data/content";
import Reveal from "./Reveal";

/**
 * Referral — the referral program section on the /offers page
 * (launched 5 Dec 2026, ends 31 Dec 2026 11:59 PM). All copy lives
 * in `referral` in src/data/content.ts. The CTA opens the Facebook
 * page inbox directly, using the same link as the Order section.
 */
export default function Referral() {
  return (
    <section id="referral" className="bg-marigold py-20 text-ink sm:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <div className="text-center">
          <Reveal>
            <p className="text-xs font-bold tracking-[0.22em] uppercase">
              {referral.eyebrow}
            </p>
            <h2 className="mt-4 font-display text-5xl leading-[0.98] font-black tracking-tight sm:text-7xl">
              {referral.title}
            </h2>
          </Reveal>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-ink/80">
            {referral.sub}
          </p>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-3">
          {referral.steps.map((step) => (
            <div
              key={step.title}
              className="rounded-[2rem] border-2 border-ink bg-cream p-6 shadow-[6px_6px_0_#1c2b1a]"
            >
              <h3 className="font-display text-2xl font-black tracking-tight">
                {step.title}
              </h3>
              <p className="mt-3 leading-relaxed text-ink/75">
                {step.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="inline-block rounded-full border-2 border-ink bg-cream px-5 py-2 text-sm font-bold tracking-wide uppercase shadow-[3px_3px_0_#1c2b1a]">
            {referral.deadline}
          </p>
          <div className="mt-8">
            <a
              href={order.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-leaf px-7 py-4 text-base font-bold whitespace-nowrap text-cream shadow-[4px_4px_0_#fff6e8] transition hover:-translate-y-0.5"
            >
              <MessageCircle size={20} />
              {referral.ctaLabel}
            </a>
          </div>
          <p className="mx-auto mt-8 max-w-xl text-sm font-medium text-ink/60">
            {referral.finePrint}
          </p>
        </div>
      </div>
    </section>
  );
}
