import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Register ScrollTrigger plugin on client-side safely
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

/**
 * Checks if the user has requested reduced motion in their OS / browser settings.
 */
export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/**
 * Standard GSAP easing presets for clean, modern micro-interactions & scroll triggers
 */
export const GSAP_EASING = {
  smooth: "power2.out",
  snappy: "power3.out",
  subtleSpring: "back.out(1.4)",
  bounce: "back.out(1.7)",
  spring: "elastic.out(1, 0.75)",
  easeOut: "sine.out",
} as const;

export { gsap, ScrollTrigger };
