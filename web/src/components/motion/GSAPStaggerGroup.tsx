"use client";

import * as React from "react";
import { useGSAP } from "@gsap/react";
import { gsap, prefersReducedMotion, GSAP_EASING } from "@/lib/motion";

interface GSAPStaggerGroupProps {
  children: React.ReactNode;
  className?: string;
  itemSelector?: string;
  staggerDelay?: number;
  duration?: number;
  yOffset?: number;
}

/**
 * Client animation boundary that staggers matching child items post-hydration.
 */
export function GSAPStaggerGroup({
  children,
  className = "",
  itemSelector = ".gsap-item",
  staggerDelay = 0.08,
  duration = 0.5,
  yOffset = 16,
}: GSAPStaggerGroupProps) {
  const containerRef = React.useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!containerRef.current) return;
      const items = containerRef.current.querySelectorAll(itemSelector);
      if (!items || items.length === 0) return;

      if (prefersReducedMotion()) {
        gsap.set(items, { opacity: 1, y: 0 });
        return;
      }

      gsap.fromTo(
        items,
        { opacity: 0, y: yOffset },
        {
          opacity: 1,
          y: 0,
          duration,
          stagger: staggerDelay,
          ease: GSAP_EASING.smooth,
          clearProps: "transform",
        }
      );
    },
    { scope: containerRef }
  );

  return (
    <div ref={containerRef} className={className}>
      {children}
    </div>
  );
}
