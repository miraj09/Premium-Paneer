# AGENTS.md — instructions for any AI working on this repo

Read this before changing anything. The human-readable versions live
in `docs/` (`PRD.md` = what the site must do, `DESIGN.md` = the design
system, `ARCHITECTURE.md` = how it is built, `CONTENT.md` = where
every word lives).

## The site in one paragraph

Landing page for **Premium Paneer** — Miraz's deshi salted paneer
business. One product only: paneer, in low / medium / high salt,
eaten raw or melted like cheese. Design direction is **Nomlet style**
(chosen by Miraz): the paneer block is the hero — it rises and turns
on scroll, then the melt sweeps across the screen; bold colour per
section; kinetic Fraunces type; sticker badges. Sections: Navbar,
Hero, Marquee, BlockMoment, Dishes, SaltPicker, WaysToEat,
WhyPremium, OrderCTA, Footer. Plus an Offers page (`/offers`:
OffersHero, Referral, OrderCTA, Footer) carrying the referral
program (ends 31 Dec 2026 11:59 PM; referrer-only 10% off paneer). Orders happen in the Facebook /
Instagram inbox — no cart, no checkout, no prices on the page.

## Commands

```bash
npm install   # once, after cloning
npm run dev   # http://localhost:3000
npm run build # must end with "✓ Compiled successfully" — verify after every change
npm run start # serve the production build
```

## How to edit

1. **Words:** edit `src/data/content.ts` ONLY. It is the single source
   of truth — every component imports from it. Never hard-code site
   copy in a component. See `docs/CONTENT.md` for the map.
2. **Add a dish:** append one object to `dishes.items` in
   `content.ts` (id / name / description / image / tag). Add the
   photo to `public/images/` first. No component change needed.
3. **Add a salt level:** append to `salt.levels`. The picker renders
   from the array.
4. **Add a section:** create `components/MySection.tsx` (one section,
   `id="my-section"`, copy from `content.ts`), render it in
   `app/page.tsx` in order, add nav links in `content.ts`, and update
   `docs/PRD.md` §5 and `docs/CONTENT.md`.
5. **Theme:** edit `@theme` tokens in `app/globals.css` only.
   Marigold is the chosen accent — ask Miraz before changing it.

## Style rules

- Keep components small and named clearly (Hero, Dishes,
  SaltPicker…). One component = one section.
- Add a brief comment on anything non-obvious (scroll-linked
  rotation, marquee duplication, order links being `#` placeholders).
- Use existing Tailwind theme tokens; do not invent a second colour
  system. One section, one background colour.
- Photos are Miraz's own (`public/images/`). Never replace them with
  stock or AI food imagery without asking.
- Respect `prefers-reduced-motion` (see `app/globals.css`).

## Do NOT

- Do not invent prices, pack sizes, weights, delivery areas, or
  nutrition numbers. They are not on the page for a reason.
- Do not invent real links: the Facebook / Instagram order URLs are
  `null` in `content.ts` — leave them until Miraz supplies real
  values.
- Do not sell ghee or samosa as products. Dishes made from paneer
  appear only as dishes.
- Do not add a backend, database, analytics, blog, cart, or checkout.
- Do not claim the build passes unless `npm run build` actually passed.

## After every change

1. Run `npm run build` and fix any errors.
2. If you changed copy, update `docs/CONTENT.md` if the map changed.
3. If you changed behaviour or sections, update `docs/PRD.md` /
   `docs/ARCHITECTURE.md` / `docs/DESIGN.md`.
