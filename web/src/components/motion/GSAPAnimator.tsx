"use client";

import { usePathname } from "next/navigation";
import { useGSAP } from "@gsap/react";
import { gsap, ScrollTrigger, prefersReducedMotion, GSAP_EASING } from "@/lib/motion";

/**
 * Class-based, lazy-loaded GSAP animator for below-the-fold Server Component reveals.
 * Targets `.gsap-reveal` (single elements) and `.gsap-stagger` (batched card grids).
 */
export function GSAPAnimator() {
  const pathname = usePathname();

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;

      const revealEls = gsap.utils.toArray<HTMLElement>(".gsap-reveal");
      revealEls.forEach((el) => {
        gsap.from(el, {
          opacity: 0,
          y: 22,
          duration: 0.55,
          ease: GSAP_EASING.smooth,
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: el,
            start: "top 88%",
            once: true,
          },
        });
      });

      const staggerEls = gsap.utils.toArray<HTMLElement>(".gsap-stagger");
      if (staggerEls.length > 0) {
        ScrollTrigger.batch(staggerEls, {
          start: "top 90%",
          once: true,
          onEnter: (batch) => {
            gsap.from(batch, {
              opacity: 0,
              y: 20,
              duration: 0.5,
              stagger: 0.08,
              ease: GSAP_EASING.smooth,
              clearProps: "transform,opacity",
            });
          },
        });
      }
    },
    { dependencies: [pathname], revertOnUpdate: true }
  );

  return null;
}
