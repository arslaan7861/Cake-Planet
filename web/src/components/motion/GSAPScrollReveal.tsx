"use client";

import * as React from "react";
import { useGSAP } from "@gsap/react";
import { gsap, ScrollTrigger, prefersReducedMotion, GSAP_EASING } from "@/lib/motion";

interface GSAPScrollRevealProps {
  children: React.ReactNode;
  className?: string;
  itemSelector?: string;
  stagger?: number;
  yOffset?: number;
  duration?: number;
  startTrigger?: string;
}

export function GSAPScrollReveal({
  children,
  className = "",
  itemSelector,
  stagger = 0.08,
  yOffset = 24,
  duration = 0.6,
  startTrigger = "top 88%",
}: GSAPScrollRevealProps) {
  const containerRef = React.useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!containerRef.current) return;

      if (prefersReducedMotion()) {
        const targets = itemSelector
          ? containerRef.current.querySelectorAll(itemSelector)
          : containerRef.current;
        gsap.set(targets, { opacity: 1, y: 0 });
        return;
      }

      const targets = itemSelector
        ? containerRef.current.querySelectorAll(itemSelector)
        : containerRef.current;

      if (!targets || (itemSelector && (targets as NodeList).length === 0)) return;

      gsap.fromTo(
        targets,
        { opacity: 0, y: yOffset },
        {
          opacity: 1,
          y: 0,
          duration,
          stagger: itemSelector ? stagger : 0,
          ease: GSAP_EASING.smooth,
          clearProps: "transform",
          scrollTrigger: {
            trigger: containerRef.current,
            start: startTrigger,
            toggleActions: "play none none none",
            once: true,
          },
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
