/** The site-wide easing curve, cubic-bezier(.2,.8,.2,1). */
export const EASE = [0.2, 0.8, 0.2, 1] as const;

/** Spring for small feedback moments (badge bounce, "Added ✓"). */
export const SPRING = { type: "spring", stiffness: 520, damping: 18, mass: 0.7 } as const;
