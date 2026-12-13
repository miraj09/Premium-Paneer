# ARCHITECTURE.md — how it is built

## 1. Stack

- **Next.js 16** App Router, React 19, TypeScript (strict).
- **Tailwind CSS v4** — theme tokens in `app/globals.css` `@theme`
  only. No `tailwind.config.js`.
- **Framer Motion 14** — scroll reveals, `useScroll` /
  `useTransform` for the Nomlet-style scroll moments, `AnimatePresence`
  for the dish gallery crossfade.
- **lucide-react** — icons only (Milk, Leaf, Salt shaker, arrows,
  message icons). No other component library; components are
  hand-built in a shadcn-like shape (small, typed, single-purpose).
- **next/font/google** — Fraunces + DM Sans, loaded in
  `app/layout.tsx` as CSS variables.

## 2. File map

```
app/
  layout.tsx      # fonts, metadata, <html lang="en">
  page.tsx        # composes the 10 sections in order, nothing else
  offers/page.tsx # /offers — OffersHero, Referral, OrderCTA, Footer
  globals.css     # Tailwind import, @theme tokens, marquee keyframes,
                  # selection/focus styles, reduced-motion rules
src/
  data/content.ts # THE single source of truth for all copy, links,
                  # dishes, salt levels, photos. Edit this, not components.
  components/
    Reveal.tsx    # fade-up-on-scroll wrapper (Framer Motion)
    Navbar.tsx    # sticky nav + mobile menu
    Hero.tsx      # kinetic headline, parallax photo, stickers, stats
    Marquee.tsx   # scrolling strip (CSS animation)
    BlockMoment.tsx # scroll-linked product moment + melt reveal
    Dishes.tsx    # interactive dish gallery (tabs + crossfade)
    SaltPicker.tsx# Low / Medium / High picker
    WaysToEat.tsx # 4 ways cards
    WhyPremium.tsx# 3 reasons
    OffersHero.tsx # /offers hero — headline, deadline, wedges photo
    Referral.tsx  # referral program section (Bangla, 3 steps)
    OrderCTA.tsx  # dark green order section
    Footer.tsx
public/
  images/         # 11 real photos (Miraz's own), see docs/CONTENT.md
  favicon.svg     # marigold square, white "P"
docs/
  PRD.md DESIGN.md ARCHITECTURE.md CONTENT.md
AGENTS.md README.md
```

## 3. Data flow

`content.ts` exports one typed object per section. Components import
only what they render and never contain copy. Photos are referenced
by path (`/images/hero-paneer.jpg`); the file names are listed in
`docs/CONTENT.md`.

## 4. How to edit

- **Change words:** edit `src/data/content.ts` only.
- **Add a dish:** append one object to `dishes.items` (id / name /
  description / image / tag). Add the photo to `public/images/` first.
  No component change needed.
- **Add a salt level:** append to `salt.levels`. The picker renders
  from the array.
- **Add a section:** create `components/MySection.tsx` (one section,
  `id="my-section"`, copy from `content.ts`), render it in
  `app/page.tsx` in order, add nav links in `content.ts`, update
  `docs/PRD.md` §5 and `docs/CONTENT.md`.
- **Change the theme:** edit `@theme` tokens in `app/globals.css`
  only. Marigold is the chosen accent — ask Miraz before changing it.

## 5. Commands

```bash
npm install   # once, after cloning
npm run dev   # http://localhost:3000
npm run build # must end with "✓ Compiled successfully"
npm run start # serve the production build
```

## 6. Notes / gotchas

- Framer Motion `useScroll` with `target` refs needs the ref on a
  real DOM element; the hero and BlockMoment use section refs.
- The marquee duplicates its item list twice and animates
  `translateX(-50%)` — keep the list even, or the loop jumps.
- `next/image` is deliberately not used; plain `<img>` keeps the
  build free of remote-image config and works with the local photos.
- No backend, no forms that submit anywhere. The order buttons are
  links (currently `#` — see PRD §8).
