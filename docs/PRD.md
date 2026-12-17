# PRD — Premium Paneer landing page

## 1. Goal

One page that makes a visitor want Premium Paneer and message the
business to order it. The business has **one product — deshi salted
paneer** — and the page sells it by showing how many delicious dishes
that one block turns into.

## 2. Audience

People in Bangladesh who buy paneer on Facebook / Instagram: home
cooks, families, and food lovers. They order by messaging the page
inbox — there is no cart, no checkout, and no online payment on this
page.

## 3. Non-goals

- No shop, cart, checkout, or payment.
- No blog, no admin panel, no analytics, no backend.
- No prices, pack sizes, or delivery areas — Miraz has not supplied
  them, and they must not be invented.
- No ghee or samosa as products. Dishes made *from* paneer (samosa,
  salad, paratha roll, melted bun) appear only as dishes, never as
  things to buy on their own.

## 4. Design direction — Nomlet style

Chosen by Miraz from four researched templates (Nomlet / Masa /
Harvest Luxe / St. Marcus). Nomlet is a one-product food-brand
template: the product itself is the hero, it rises and turns as you
scroll, then pours across the screen; bold colour per section,
kinetic type, sticker badges. Adapted for paneer:

- **The Block moment:** the paneer block is the hero. On scroll it
  rises, turns slightly, and the melt (melted bun photo) sweeps
  across the screen — the paneer equivalent of Nomlet's jar
  pouring out.
- **Bold colour per section:** cream hero, marigold marquee, dark
  green dishes section, butter salt section, dark green order
  section. One section, one colour — never a gradient soup.
- **Kinetic type:** oversized Fraunces headlines with staggered word
  reveals and italic accents; a scrolling marquee strip.
- **Stickers:** rotated pill badges ("100% PURE MILK", "SALT YOUR
  WAY", "DESHI MADE") floating on the hero photo.
- **Real photos only:** all 11 photos are Miraz's own product and
  dish photos. No AI food imagery, no stock photos.

## 5. Sections (in order)

| # | Section | Purpose |
|---|---------|---------|
| 1 | Navbar (sticky) | Wordmark, links, Order CTA |
| 2 | Hero | Giant headline, hero photo with scroll parallax + rotation, stickers, salt pills, stats |
| 3 | Marquee | "EAT IT RAW • MELT IT • FRY IT • CRUMBLE IT" scrolling strip |
| 4 | The Block | Scroll-linked product moment: texture photo turns/scales, melt reveal sweeps in |
| 5 | Dishes | Interactive gallery — one paneer, 8 dishes, click to switch |
| 6 | Salt, your way | Low / Medium / High picker (interactive) |
| 7 | How to eat | 4 ways: Raw, Melt, Fry, Crumble |
| 8 | Why premium | 3 reasons: pure milk, deshi made, salt your way |
| 9 | Order | Dark green CTA with pack photo — order in the inbox |
| 10 | Footer | Wordmark, links, deshi note |

**Offers page (`/offers`, added 2026-12-13):** Navbar → OffersHero →
Referral → Order → Footer. The referral program (launched 5 Dec 2026,
ends 31 Dec 2026 11:59 PM): first purchase earns a unique code in the
inbox; every use earns the referrer 10% off paneer on a next order;
the friend gets no discount; one discount per order, never stacked.
Nav "Offers" links here; home-section nav links use `/#…` so they work
from both pages.

## 6. Content rules

- Every word on the page lives in `src/data/content.ts` — see
  `docs/CONTENT.md`. Never hard-code copy in a component.
- Claims allowed (from Miraz): deshi salted paneer; low / medium /
  high salt; can be eaten raw or melted like cheese; made from pure
  milk (his launch caption: "খাঁটি দুধ থেকে তৈরি").
- Salt-level taste descriptions are marketing characterisations —
  Miraz should confirm the wording (flagged in `docs/CONTENT.md`).
- Dish descriptions describe only what the photo shows.
- Order buttons link to `#` until Miraz supplies the real Facebook /
  Instagram page URLs — see §8 TODOs.

## 7. Acceptance criteria

- `npm run build` passes with no errors.
- Page renders at 1440px and 390px with no horizontal scroll and no
  overlapping text.
- Hero photo, dish gallery, salt picker, and order buttons all work
  by click/tap; autoplay is not used for the gallery.
- All photos are local (`public/images/`), nothing hotlinked.
- Reduced-motion users get a static page (marquee and scroll
  animations disabled).

## 8. TODOs before publishing

1. Replace the `#` order links in `src/data/content.ts`
   (`order.facebookUrl`, `order.instagramUrl`) with the real
   Premium Paneer Facebook and Instagram page URLs.
2. Confirm the salt-level descriptions in `docs/CONTENT.md`.
3. Confirm the Bangla accent line ("খাঁটি দুধ থেকে তৈরি") reads
   correctly.
