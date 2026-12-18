/**
 * Shared Framer Motion presets.
 * One easing curve and a small set of durations keep movement consistent —
 * calm and quick, never bouncy.
 */

export const ease = [0.22, 1, 0.36, 1]

export const spring = { type: 'spring', stiffness: 420, damping: 36, mass: 0.8 }
export const softSpring = { type: 'spring', stiffness: 260, damping: 30 }

/** Parent that staggers its children on mount. */
export const stagger = (step = 0.06, delay = 0) => ({
  hidden: {},
  show: { transition: { staggerChildren: step, delayChildren: delay } },
})

/** Child that rises gently into place. */
export const fadeUp = {
  hidden: { opacity: 0, y: 10 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease } },
}

export const fadeIn = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.4, ease } },
}

/** Floating menus / popovers. */
export const popover = {
  initial: { opacity: 0, y: -4, scale: 0.97 },
  animate: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.18, ease } },
  exit: { opacity: 0, y: -4, scale: 0.97, transition: { duration: 0.12, ease } },
}

/** Content that swaps in place (e.g. the selected case). */
export const swap = {
  initial: { opacity: 0, x: 12 },
  animate: { opacity: 1, x: 0, transition: { duration: 0.32, ease } },
  exit: { opacity: 0, x: -12, transition: { duration: 0.18, ease } },
}
