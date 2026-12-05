import { ExternalLink, MessageCircle, Phone } from "lucide-react";
import { order } from "@/src/data/content";
import Reveal from "./Reveal";

/**
 * OrderCTA — dark green order section with the packed tubs photo.
 * "Message on Facebook" opens the page inbox directly in Messenger;
 * visitors can also open the Facebook page or call/text the contact number.
 */
export default function OrderCTA() {
  return (
    <section id="order" className="overflow-hidden bg-leaf py-16 text-cream sm:py-24 lg:py-28">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 lg:grid-cols-2">
        <div className="text-center lg:text-left">
          <Reveal>
            <p className="text-xs font-bold tracking-[0.22em] text-marigold uppercase">
              {order.eyebrow}
            </p>
            <h2 className="mt-4 font-display text-4xl leading-[0.98] font-black tracking-tight sm:text-6xl lg:text-7xl">
              {order.title}
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-cream/80 sm:text-lg lg:mx-0">
              {order.sub}
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="mt-8 flex flex-col items-center justify-center gap-3.5 sm:mt-10 sm:flex-row sm:flex-wrap lg:justify-start">
              <a
                href={order.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full shrink-0 items-center justify-center gap-2 rounded-full bg-marigold px-6 py-4 text-base font-bold whitespace-nowrap text-ink shadow-[4px_4px_0_#fff6e8] transition hover:-translate-y-0.5 hover:bg-marigold-deep hover:text-white sm:w-auto sm:px-7"
              >
                <MessageCircle size={20} />
                {order.facebookLabel}
              </a>
              <a
                href={order.instagramUrl ?? "#"}
                target={order.instagramUrl ? "_blank" : undefined}
                rel={order.instagramUrl ? "noopener noreferrer" : undefined}
                className="inline-flex w-full shrink-0 items-center justify-center gap-2 rounded-full border-2 border-cream px-6 py-4 text-base font-bold whitespace-nowrap text-cream transition hover:-translate-y-0.5 hover:bg-cream hover:text-leaf sm:w-auto sm:px-7"
              >
                <MessageCircle size={20} />
                {order.instagramLabel}
              </a>
            </div>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm font-medium text-cream/85 lg:justify-start">
              <a
                href={order.phoneHref}
                className="inline-flex items-center gap-2 transition hover:text-marigold"
              >
                <Phone size={16} className="text-marigold" />
                <span>{order.phone}</span>
              </a>
              <a
                href={order.facebookPageUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 transition hover:text-marigold"
              >
                <span>{order.facebookPageLabel}</span>
                <ExternalLink size={14} className="text-marigold" />
              </a>
            </div>
            <p className="mt-6 text-sm font-medium text-cream/60">{order.note}</p>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <div className="relative mx-auto w-full max-w-[480px]">
            <img
              src={order.image}
              alt={order.imageAlt}
              loading="lazy"
              className="aspect-[4/3] w-full -rotate-2 rounded-[2rem] border-2 border-cream/25 object-cover shadow-[8px_8px_0_#f2a71b]"
            />
            <span className="absolute -bottom-4 right-4 rotate-3 rounded-full border-2 border-ink bg-marigold px-4 py-2 text-xs font-bold tracking-wide text-ink uppercase shadow-[3px_3px_0_#fff6e8] sm:right-6">
              {order.sticker}
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
