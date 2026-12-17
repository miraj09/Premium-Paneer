import { ExternalLink, MessageCircle, Phone } from "lucide-react";
import { footer, nav, order, site } from "@/src/data/content";

/** Footer — wordmark, navigation, contacts, credit. */
export default function Footer() {
  return (
    <footer className="bg-ink py-12 text-cream sm:py-14">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <img
            src={site.logo}
            alt="Premium Paneer logo"
            className="w-44 rounded-xl border border-cream/20 sm:w-52"
          />
          <p className="mt-4 max-w-xs leading-relaxed text-cream/70">{footer.note}</p>
          <p className="mt-2 text-sm font-bold text-marigold">{footer.bangla}</p>
        </div>

        <nav className="flex flex-col gap-2.5" aria-label="Footer">
          <p className="text-xs font-bold tracking-[0.2em] text-marigold uppercase">Explore</p>
          {nav.links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-cream/75 transition hover:text-marigold"
            >
              {link.label}
            </a>
          ))}
          <a
            href="/#order"
            className="text-sm font-bold text-marigold transition hover:text-cream"
          >
            {nav.cta}
          </a>
        </nav>

        <div className="flex flex-col gap-3">
          <p className="text-xs font-bold tracking-[0.2em] text-marigold uppercase">Contacts</p>
          <a
            href={order.phoneHref}
            className="inline-flex items-center gap-2 text-sm font-medium text-cream/85 transition hover:text-marigold"
          >
            <Phone size={15} className="shrink-0 text-marigold" />
            <span>{order.phone}</span>
          </a>
          <a
            href={order.facebookUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-medium text-cream/85 transition hover:text-marigold"
          >
            <MessageCircle size={15} className="shrink-0 text-marigold" />
            <span>{order.facebookLabel}</span>
          </a>
          <a
            href={order.facebookPageUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-medium text-cream/85 transition hover:text-marigold"
          >
            <ExternalLink size={15} className="shrink-0 text-marigold" />
            <span>{order.facebookPageLabel}</span>
          </a>
        </div>
      </div>

      <div className="mx-auto mt-10 flex max-w-6xl flex-wrap items-center justify-between gap-3 border-t border-cream/15 px-5 pt-6">
        <p className="text-xs text-cream/50">
          © {new Date().getFullYear()} {site.name}
        </p>
        <p className="text-xs text-cream/50">{footer.credit}</p>
      </div>
    </footer>
  );
}
