# DESIGN.md — design system

Decisions from the template research (Pinterest / Framer / Rocket
templates, Nov 2026). The direction is **Nomlet** (one-product food
brand: product hero moment, bold colour per section, kinetic type,
stickers), with the Fraunces + DM Sans pairing from Harvest Luxe and
the three-colour restraint of St. Marcus.

## 1. Colours — three brand colours + ink, nothing else

| Token | Hex | Use |
|---|---|---|
| `--color-cream` | `#FFF6E8` | Page background, light sections |
| `--color-butter` | `#FDEBC8` | Soft section background (salt) |
| `--color-marigold` | `#F2A71B` | Brand colour: CTAs, marquee, highlights |
| `--color-marigold-deep` | `#D18A0B` | CTA hover |
| `--color-leaf` | `#14352A` | Dark sections (dishes, order), dark text on cream |
| `--color-leaf-2` | `#1D4A38` | Dark section accents, cards on leaf |
| `--color-ink` | `#1C1917` | Body text |
| `--color-ink-soft` | `#57534E` | Secondary text |

Rules: one section, one background colour. Marigold is the only
accent — it never shares a section with another accent colour.
Photos carry all other colour. Do not add a fourth brand colour
without asking Miraz.

## 2. Typography

| Role | Font | Use |
|---|---|---|
| Display | **Fraunces** (Google Fonts, 400–900 + italic) | All headlines, wordmark, big numbers |
| Body | **DM Sans** (Google Fonts, 400/500/700) | Body copy, labels, buttons, nav |

- Headlines: tight leading (`leading-[0.95]`), tight tracking,
  italic accent word in marigold or leaf.
- Eyebrows: DM Sans, 12px, bold, uppercase, letter-spacing 0.18em.
- Body: 16–17px, relaxed leading.
- Never use a third font family.

## 3. Shape, spacing, imagery

- Radius: photos `rounded-[2rem]` (large) / `rounded-3xl` (cards);
  pills and stickers fully rounded.
- Stickers: rotated 3–6°, cream background, 2px ink border, hard
  shadow (`shadow-[4px_4px_0_#1C1917]`), DM Sans bold uppercase.
- Photos: Miraz's real photos, `object-cover`, never stretched.
  Hero photo in an arched frame (`rounded-t-[999px]` on top).
- Section padding: `py-20 sm:py-28`, container `max-w-6xl`.

## 4. Motion principles

- **Scroll-linked (Nomlet moment):** hero photo parallax + slight
  rotation tied to scroll; Block section texture photo rotates
  −8° → 8° and scales 1 → 1.08; melt image sweeps in with a
  clip-path reveal.
- **Entrance:** staggered word/line reveals on headlines
  (Framer Motion), fade-up on cards (`Reveal` component).
- **Interactive:** dish gallery crossfades (0.4s); salt picker
  animates the active card; buttons scale 1.03 on hover.
- **Marquee:** CSS animation, 22s linear infinite.
- **Speed:** nothing slower than 0.6s; the page should feel snappy,
  not floaty.
- **Reduced motion:** `@media (prefers-reduced-motion: reduce)`
  disables the marquee and scroll transforms; Framer Motion
  `useReducedMotion` disables the hero rotation.

## 5. Component inventory

Navbar, Hero, Marquee, BlockMoment, Dishes, SaltPicker, WaysToEat,
WhyPremium, OrderCTA, Footer, Reveal (shared). One component = one
section. All copy from `src/data/content.ts`; all tokens from
`app/globals.css` `@theme`.
