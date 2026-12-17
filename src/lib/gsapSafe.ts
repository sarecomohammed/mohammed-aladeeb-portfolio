import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/** Prefer play-once so scrolling back up never hides content. */
export const PLAY_ONCE = "play none none none" as const;

export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/**
 * Fade/slide into view once on scroll. If reduced-motion is on,
 * elements stay fully visible with no animation.
 */
export function revealOnScroll(
  targets: gsap.TweenTarget,
  vars: gsap.TweenVars = {},
) {
  if (prefersReducedMotion()) {
    gsap.set(targets, { clearProps: "all", opacity: 1, y: 0, x: 0 });
    return;
  }

  const { scrollTrigger, ...rest } = vars;

  gsap.fromTo(
    targets,
    { opacity: 0, y: 40 },
    {
      opacity: 1,
      y: 0,
      duration: 0.7,
      ease: "power2.out",
      ...rest,
      scrollTrigger: {
        start: "top 85%",
        toggleActions: PLAY_ONCE,
        ...(typeof scrollTrigger === "object" && scrollTrigger
          ? scrollTrigger
          : {}),
      },
    },
  );
}

export { gsap, ScrollTrigger };
