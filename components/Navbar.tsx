"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import { nav, site } from "@/src/data/content";

/** Sticky navbar: wordmark, links, Order CTA, mobile menu. */
export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b border-ink/10 bg-cream/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <a href="#top" className="shrink-0" aria-label="Premium Paneer — back to top">
          <img
            src={site.logo}
            alt="Premium Paneer logo"
            className="h-11 w-auto rounded-md border border-ink/10"
          />
        </a>
        <nav className="hidden items-center gap-7 md:flex" aria-label="Main">
          {nav.links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-ink-soft transition hover:text-leaf"
            >
              {link.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <a
            href="#order"
            className="rounded-full bg-marigold px-4 py-2 text-xs font-bold whitespace-nowrap text-ink shadow-[3px_3px_0_#1c1917] transition hover:-translate-y-0.5 hover:bg-marigold-deep hover:text-white sm:px-5 sm:py-2.5 sm:text-sm"
          >
            {nav.cta}
          </a>
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-ink/15 md:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
      {open && (
        <nav className="border-t border-ink/10 bg-cream px-5 py-4 md:hidden" aria-label="Mobile">
          <div className="flex flex-col gap-3">
            {nav.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="text-base font-medium text-ink"
              >
                {link.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
