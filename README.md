# Premium Paneer — landing page

One page for **Premium Paneer**: deshi salted paneer, one product,
endless dishes. Built in the **Nomlet style** — the paneer block is
the hero, it rises and turns as you scroll, then the melt sweeps
across the screen; bold colour per section, kinetic type, sticker
badges.

## Run it

```bash
npm install
npm run dev    # http://localhost:3000
npm run build  # production build
npm run start  # serve the production build
```

## Stack

Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS v4 ·
Framer Motion · lucide-react · Fraunces + DM Sans (Google Fonts).

## Structure

```
app/                  # layout, page (composes the sections), globals.css
src/data/content.ts   # ALL copy, links, dishes, salt levels — edit this
src/components/       # one component per section
public/images/        # 11 real photos (Miraz's own product + dish photos)
docs/                 # PRD, DESIGN, ARCHITECTURE, CONTENT
```

## How to edit

- **Words:** `src/data/content.ts` only — see `docs/CONTENT.md`.
- **Add a dish:** add the photo to `public/images/`, append one
  object to `dishes.items` in `content.ts`. Nothing else changes.
- **Theme:** `@theme` tokens in `app/globals.css` only.

## Before publishing

1. Put the real Facebook and Instagram page URLs in
   `src/data/content.ts` (`order.facebookUrl`,
   `order.instagramUrl`) — the Order buttons currently link to `#`.
2. Confirm the salt-level descriptions and the Bangla accent line
   (see `docs/CONTENT.md` §3).

## Design

See `docs/DESIGN.md` for the full system: cream / butter / marigold /
deep leaf green, Fraunces display + DM Sans body, one background
colour per section, stickers, scroll-linked product moment.
