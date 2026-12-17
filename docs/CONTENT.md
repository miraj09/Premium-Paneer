# CONTENT.md — where every word and photo lives

All copy is in `src/data/content.ts`. This file is the map. If a
word changes on the page, change it there — never in a component.

## 1. Copy map

| Page text | Location in `content.ts` |
|---|---|
| Site name, title, description, Bangla accent line | `site` |
| Nav links + Order button label | `nav` |
| Hero eyebrow, headline lines, sub, CTAs, stickers, stats | `hero` |
| Marquee words | `marquee.items` |
| Block moment eyebrow, title, body, melt caption | `block` |
| Dish gallery title, sub, all 5 dishes | `dishes` |
| Salt section title, sub, all 3 levels | `salt` |
| How-to-eat title + 4 ways | `ways` |
| Why-premium title + 3 reasons | `why` |
| Offers page hero, deadline, countdown (DD:HH:MM to 31 Dec 2026 23:59 Dhaka), meta title/description | `offersPage` |
| Referral section (Bangla steps, deadline, fine print) | `referral` |
| Order title, sub, button labels, inbox note | `order` |
| Footer note | `footer` |

## 2. Photos (all Miraz's own, `public/images/`)

| File | What it is | Used in |
|---|---|---|
| `hero-paneer.jpg` (945×1232) | Hand holding a round paneer block | Hero |
| `logo.jpg` (990×725) | Brand logo plaque, cropped from its wood background | Navbar, footer |
| `paneer-tray.jpg` (945×1242) | Three paneer wheels on a tray | Block moment (secondary) |
| `paneer-texture.jpg` (768×899) | Macro close-up of paneer texture | Block moment (main), Crumble way |
| `paneer-wedges.jpg` (639×743) | Paneer wedges on plate, city view behind | Raw way, Offers hero |
| `dish-pasta.jpg` (768×879) | Fusilli baked with melted paneer | Dishes |
| `dish-sandwich.jpg` (945×1027) | Triangle sandwich, melted paneer | Dishes |
| `dish-biryani.jpg` (1600×2133) | Biryani with paneer slices | Dishes |
| `dish-noodles.jpg` (1076×1340) | Noodles with melted paneer | Dishes |
| `dish-salad.jpg` (1536×2048) | Paneer salad bowl | Dishes |
| `dish-paratha.jpg` (1076×1288) | Paratha rolls | Dishes |
| `dish-samosa.jpg` (960×1280) | Fried paneer samosa | Dishes, Fry way |
| `dish-bun.jpg` (1482×1600) | Paneer melted in a bun | Dishes, Melt way, melt reveal |
| `ways-melt.jpg` (1080×1349) | Folded paratha, cheese oozing | Melt way |
| `why-candle.jpg` (1600×900) | Paneer slices on a tray beside a candle | Why premium |
| `pack-tubs.jpg` (768×886) | Five labelled paneer tubs | Order section |

Source files live in `~/workspace/user/media_library/image/`
(the original uploads). Do not hotlink them; the copies in
`public/images/` are the ones the site serves.

## 3. Claims — what is safe to say

Safe (from Miraz): deshi salted paneer; low / medium / high salt;
eaten raw or melted like cheese; made from pure milk; dishes shown
(salad, paratha roll, samosa, melted bun, paneer + chai) are made
from this paneer.

**Confirm with Miraz:**
- Salt-level taste descriptions (`salt.levels[].description`) —
  marketing characterisations of low/medium/high, not his words.
- The Bangla accent line "খাঁটি দুধ থেকে তৈরি" (from his launch
  poster caption).

**Photo notes (v2, 2026-11-29):**
- Miraz sent 21 more photos plus his logo, and said the photos need
  not be used as-is — they are not professional shots, so they may
  be modified. All photos in `public/images/` are colour-graded
  (auto-contrast, warmer, sharper) and resized to max 1600px; the
  product itself is untouched and recognisable. The logo plaque was
  cropped out of its wood background (`logo.jpg`).
- Correction: v1 labelled `IMG-20260614-WA0009.jpg` as "Paneer &
  Chai" — the photo is actually paneer slices on a tray beside a
  lit candle, with no chai in it. v2 uses it as the Why-premium
  photo (`why-candle.jpg`) and the chai dish is gone.

**Never add:** prices, pack sizes, weights, delivery areas, or
health/nutrition numbers — none were supplied.

## 4. TODOs (same as PRD §8)

1. `order.facebookUrl` / `order.instagramUrl` in `content.ts` are
   `null` — the Order buttons link to `#` until the real page URLs
   are supplied.
2. Confirm salt descriptions + Bangla line (see §3).
