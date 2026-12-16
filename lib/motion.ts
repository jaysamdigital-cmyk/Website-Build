/* Shared motion language, one entry per act. GSAP owns scroll scenes; Motion owns component state.
   Never animate the same element with both. */
export const motionTokens = {
  cinematic: { ease: "expo.out", duration: 1.2 },      // Act 0: heavy, slow
  brutalist: { ease: "power4.inOut", duration: 0.4 },  // Act 1: hard, snappy, no bounce
  neon: { ease: "steps(6)", altEase: "power2.out", duration: 0.25 }, // Act 2: glitchy, quick
  film: { ease: "power2.inOut", duration: 0.8 },       // Act 3: smooth, filmic
  dreamy: { type: "spring", stiffness: 60, damping: 14, mass: 1 }, // Act 4: Motion spring, about 1 s
  reduced: { ease: "none", duration: 0.2 },            // reduced motion: simple fades only
} as const;

/* Breakpoints shared with gsap.matchMedia(). Heavy scenes only build on large screens with full motion. */
export const media = {
  full: "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
  mobile: "(max-width: 767px) and (prefers-reduced-motion: no-preference)",
  reduce: "(prefers-reduced-motion: reduce)",
} as const;
