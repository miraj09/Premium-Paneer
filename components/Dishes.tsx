"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { dishes } from "@/src/data/content";
import Reveal from "./Reveal";

const AUTOPLAY_MS = 2500;

/** Shortest signed distance from the active card, wrapping around. */
function ringOffset(index: number, active: number, total: number) {
  let d = (index - active) % total;
  if (d > total / 2) d -= total;
  if (d < -total / 2) d += total;
  return d;
}

/**
 * One card in the coverflow. The card itself is a button (click a
 * neighbour to bring it to the front). Its x follows the shared
 * drag value live, so a swipe moves the whole row with your finger.
 */
function DishCard({
  dish,
  offset,
  cardWidth,
  cardHeight,
  spacing,
  dragX,
  isActive,
  reduce,
  onSelect,
  justDragged,
}: {
  dish: (typeof dishes.items)[number];
  offset: number;
  cardWidth: number;
  cardHeight: number;
  spacing: number;
  dragX: MotionValue<number>;
  isActive: boolean;
  reduce: boolean;
  onSelect: () => void;
  justDragged: React.MutableRefObject<boolean>;
}) {
  const baseX = offset * spacing;
  const positionX = useMotionValue(baseX);
  const x = useTransform<number, number>(
    [positionX, dragX],
    ([position, drag]) => position + drag * 0.9,
  );
  const visible = Math.abs(offset) <= 2;

  useEffect(() => {
    const controls = animate(
      positionX,
      baseX,
      reduce ? { duration: 0 } : { type: "tween", duration: 0.9, ease: "easeInOut" },
    );
    return () => controls.stop();
  }, [baseX, positionX, reduce]);

  return (
    <div
      className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
      style={{
        width: cardWidth,
        height: cardHeight,
        zIndex: 30 - Math.abs(offset) * 10,
        pointerEvents: visible ? "auto" : "none",
      }}
    >
      <motion.button
        type="button"
        aria-label={dish.name}
        aria-current={isActive}
        onClick={() => {
          if (!justDragged.current) onSelect();
        }}
        style={{ x, transformPerspective: 1100 }}
        initial={false}
        animate={{
          rotateY: offset * -16,
          scale: offset === 0 ? 1 : offset === 1 || offset === -1 ? 0.86 : 0.72,
          opacity: offset === 0 ? 1 : offset === 1 || offset === -1 ? 0.55 : 0.22,
        }}
        transition={
          reduce ? { duration: 0 } : { type: "tween", duration: 0.9, ease: "easeInOut" }
        }
        className="block h-full w-full cursor-pointer overflow-hidden rounded-[2rem] border-2 border-cream/25 shadow-[8px_8px_0_rgba(0,0,0,0.25)] outline-none focus-visible:border-marigold"
      >
        <img
          src={dish.image}
          alt={dish.name}
          loading="lazy"
          draggable={false}
          className="h-full w-full object-cover select-none"
        />
        {isActive && (
          <span className="absolute top-4 left-4 rotate-[-3deg] rounded-full bg-marigold px-4 py-1.5 text-xs font-bold tracking-wide text-ink uppercase shadow-[3px_3px_0_#1c1917]">
            {dish.tag}
          </span>
        )}
      </motion.button>
    </div>
  );
}

/**
 * Dishes — a coverflow slider on a dark green section. The active
 * dish sits large in the middle, neighbours peek at the sides,
 * tipped away. Drag / swipe, arrows, dots, or a tap on a neighbour
 * to move; autoplay rolls every 2.5 seconds and pauses while the
 * visitor focuses or drags. All 8 dishes come from
 * content.ts — nothing is hard-coded here.
 */
export default function Dishes() {
  const total = dishes.items.length;
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [paused, setPaused] = useState(false);
  const reduce = useReducedMotion();
  const dragX = useMotionValue(0);
  const draggingRef = useRef(false);
  const justDragged = useRef(false);

  // Card size: 420px on desktop, 78vw on small screens.
  const [cardWidth, setCardWidth] = useState(420);
  useEffect(() => {
    const measure = () => setCardWidth(Math.min(420, window.innerWidth * 0.78));
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);
  const cardHeight = cardWidth * 1.25;
  const spacing = cardWidth * 0.62;

  const goTo = useCallback(
    (index: number) => {
      setActive(((index % total) + total) % total);
    },
    [total],
  );
  const next = useCallback(() => goTo(active + 1), [active, goTo]);
  const prev = useCallback(() => goTo(active - 1), [active, goTo]);

  // Autoplay keeps its cadence unless paused, hidden, or being dragged.
  useEffect(() => {
    if (!playing) return;
    const id = window.setInterval(() => {
      if (paused || draggingRef.current) return;
      if (document.visibilityState !== "visible") return;
      setActive((a) => (a + 1) % total);
    }, AUTOPLAY_MS);
    return () => window.clearInterval(id);
  }, [playing, paused, reduce, total]);

  const activeDish = dishes.items[active];

  const endDrag = (_: unknown, info: { offset: { x: number }; velocity: { x: number } }) => {
    draggingRef.current = false;
    if (info.offset.x < -60 || info.velocity.x < -500) next();
    else if (info.offset.x > 60 || info.velocity.x > 500) prev();
    animate(
      dragX,
      0,
      reduce ? { duration: 0 } : { type: "tween", duration: 0.9, ease: "easeInOut" },
    );
    if (Math.abs(info.offset.x) > 30) {
      justDragged.current = true;
      window.setTimeout(() => {
        justDragged.current = false;
      }, 150);
    }
  };

  return (
    <section id="dishes" className="overflow-hidden bg-leaf py-20 text-cream sm:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal>
          <p className="text-xs font-bold tracking-[0.22em] text-marigold uppercase">
            {dishes.eyebrow}
          </p>
          <h2 className="mt-4 max-w-2xl font-display text-4xl leading-[1.02] font-black tracking-tight sm:text-5xl">
            {dishes.title}
          </h2>
        </Reveal>
        <p className="mt-4 max-w-xl text-lg leading-relaxed text-cream/75">{dishes.sub}</p>
      </div>

      {/* Coverflow viewport — the drag surface. */}
      <motion.div
        data-testid="dish-slider"
        role="region"
        aria-roledescription="carousel"
        aria-label="Paneer dishes"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") next();
          if (e.key === "ArrowLeft") prev();
        }}
        onFocusCapture={() => setPaused(true)}
        onBlurCapture={() => setPaused(false)}
        drag="x"
        dragConstraints={{ left: 0, right: 0 }}
        dragElastic={0}
        dragMomentum={false}
        onDragStart={() => {
          draggingRef.current = true;
        }}
        onDrag={(_, info) => dragX.set(info.offset.x)}
        onDragEnd={endDrag}
        className="relative mt-12 cursor-grab touch-pan-y active:cursor-grabbing"
        style={{ height: cardHeight + 16 }}
      >
        {dishes.items.map((dish, i) => (
          <DishCard
            key={dish.id}
            dish={dish}
            offset={ringOffset(i, active, total)}
            cardWidth={cardWidth}
            cardHeight={cardHeight}
            spacing={spacing}
            dragX={dragX}
            isActive={i === active}
            reduce={reduce ?? false}
            onSelect={() => goTo(i)}
            justDragged={justDragged}
          />
        ))}
      </motion.div>

      {/* Active dish — name, tag and description. */}
      <div className="mx-auto max-w-6xl px-5">
        <div className="mt-8 min-h-[132px] text-center sm:min-h-[120px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeDish.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: reduce ? 0 : 0.25 }}
            >
              <span className="inline-block rotate-[-2deg] rounded-full bg-marigold px-4 py-1.5 text-xs font-bold tracking-wide text-ink uppercase shadow-[3px_3px_0_#fff6e8]">
                {activeDish.tag}
              </span>
              <h3
                data-testid="dish-active-name"
                className="mt-3 font-display text-3xl font-black tracking-tight sm:text-4xl"
              >
                {activeDish.name}
              </h3>
              <p className="mx-auto mt-2 max-w-xl leading-relaxed text-cream/80">
                {activeDish.description}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Controls — arrows, dots, counter, play/pause. */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3 sm:gap-6">
          <button
            type="button"
            data-testid="dish-prev"
            aria-label="Previous dish"
            onClick={prev}
            className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-cream/40 text-cream transition hover:border-marigold hover:bg-marigold hover:text-ink sm:h-11 sm:w-11"
          >
            <ChevronLeft size={20} strokeWidth={2.5} />
          </button>

          <div className="flex items-center gap-2" role="tablist" aria-label="Choose a dish">
            {dishes.items.map((dish, i) => (
              <button
                key={dish.id}
                type="button"
                role="tab"
                aria-selected={i === active}
                aria-label={`Go to ${dish.name}`}
                onClick={() => goTo(i)}
                className={`h-2.5 rounded-full transition-all duration-300 ${
                  i === active ? "w-8 bg-marigold" : "w-2.5 bg-cream/30 hover:bg-cream/60"
                }`}
              />
            ))}
          </div>

          <span className="font-display text-lg font-black tracking-wide text-cream/80 tabular-nums">
            {active + 1} / {total}
          </span>

          <button
            type="button"
            data-testid="dish-next"
            aria-label="Next dish"
            onClick={next}
            className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-cream/40 text-cream transition hover:border-marigold hover:bg-marigold hover:text-ink"
          >
            <ChevronRight size={20} strokeWidth={2.5} />
          </button>

          <button
            type="button"
            data-testid="dish-autoplay"
            aria-label={playing ? "Pause autoplay" : "Play autoplay"}
            aria-pressed={playing}
            onClick={() => setPlaying((p) => !p)}
            className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-cream/40 text-cream transition hover:border-marigold hover:bg-marigold hover:text-ink"
          >
            {playing ? <Pause size={18} /> : <Play size={18} />}
          </button>
        </div>
      </div>
    </section>
  );
}
