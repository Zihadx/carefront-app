/**
 * Motion primitives for CareFront.
 *
 * These mirror the CSS timing tokens in globals.css so JS-driven animation
 * (Motion / Framer Motion) and CSS transitions stay in sync.
 *
 * Usage guidance: motion should be deliberate, not scattered. Reach for one
 * orchestrated moment (a hero entrance, a single reveal) rather than adding
 * fade-and-slide-up to every section — see brief §56/§57. Interaction
 * feedback (hover, open/close, expand) is always welcome; ambient
 * scroll-triggered reveals on every block are not the default.
 */

export const duration = {
  fast: 0.15,
  base: 0.25,
  slow: 0.4,
  deliberate: 0.6,
} as const;

export const ease = {
  out: [0.16, 1, 0.3, 1] as const,
  inOut: [0.65, 0, 0.35, 1] as const,
};

/** A restrained fade + rise, for the one deliberate entrance on a page. */
export const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: duration.slow, ease: ease.out },
  },
};

/** Plain fade, for content swaps (e.g. AI message transitions). */
export const fade = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: duration.base, ease: ease.out } },
};

/** Subtle scale-in, for dialogs, dropdowns, popovers. */
export const scaleIn = {
  hidden: { opacity: 0, scale: 0.98 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: duration.fast, ease: ease.out },
  },
};

/** Stagger helper for a small set of children in one deliberate reveal. */
export function staggerChildren(step = 0.06) {
  return {
    hidden: {},
    visible: {
      transition: { staggerChildren: step },
    },
  };
}
