"use client";

import * as React from "react";
import { useGSAP } from "@gsap/react";
import { gsap, prefersReducedMotion, GSAP_EASING } from "@/lib/motion";

interface GSAPFadeInProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  yOffset?: number;
}

/**
 * Client animation boundary that fades in server- or client-rendered children post-hydration.
 */
export function GSAPFadeIn({
  children,
  className = "",
  delay = 0,
  duration = 0.6,
  yOffset = 18,
}: GSAPFadeInProps) {
  const containerRef = React.useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) {
        gsap.set(containerRef.current, { opacity: 1, y: 0 });
        return;
      }

      gsap.fromTo(
        containerRef.current,
        { opacity: 0, y: yOffset },
        {
          opacity: 1,
          y: 0,
          duration,
          delay,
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
