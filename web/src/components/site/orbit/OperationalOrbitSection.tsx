"use client";

import React, { useRef, useState, useEffect } from "react";
import { OrbitHubCanvas } from "./OrbitHubCanvas";
import { OrbitChapterCards, CHAPTERS } from "./OrbitChapterCards";
import { OrbitCockpitPreview } from "./OrbitCockpitPreview";
import { gsap, ScrollTrigger, prefersReducedMotion } from "@/lib/motion";
import { Cpu } from "lucide-react";

export function OperationalOrbitSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const pinContainerRef = useRef<HTMLDivElement>(null);
  const [activeChapter, setActiveChapter] = useState(0);

  useEffect(() => {
    if (prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const isDesktop = window.matchMedia("(min-width: 1024px)").matches;
      if (!isDesktop || !sectionRef.current || !pinContainerRef.current) return;

      ScrollTrigger.create({
        trigger: sectionRef.current,
        pin: pinContainerRef.current,
        start: "top top",
        end: "+=250%",
        scrub: 1,
        onUpdate: (self) => {
          const progress = self.progress;
          const chapterIdx = Math.min(
            Math.floor(progress * CHAPTERS.length),
            CHAPTERS.length - 1
          );
          setActiveChapter(chapterIdx);
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="operational-orbit"
      ref={sectionRef}
      className="relative border-t border-border/60 bg-background/50 overflow-hidden"
    >
      <div
        ref={pinContainerRef}
        className="min-h-screen py-16 flex flex-col justify-center max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8"
      >
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-indigo-600 dark:text-cyan-400 font-semibold">
            <Cpu className="w-3.5 h-3.5" /> The Operational Orbit
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-foreground font-sans">
            The Autonomous Business Lifecycle
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
            Scroll to observe how KoreOS moves from raw unstructured communications to autonomous multi-agent execution and self-synthesized visual intelligence.
          </p>
        </div>

        {/* 3-Column / Responsive Orbit Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pt-4">
          {/* Left: Chapter Steps Indicator */}
          <div className="lg:col-span-4 order-2 lg:order-1">
            <OrbitChapterCards
              activeChapter={activeChapter}
              onSelectChapter={(id) => setActiveChapter(id)}
            />
          </div>

          {/* Center: Visual Orbital Dial & Orca Hub */}
          <div className="lg:col-span-4 order-1 lg:order-2 flex justify-center">
            <OrbitHubCanvas
              activeChapter={activeChapter}
              onSelectChapter={(id) => setActiveChapter(id)}
            />
          </div>

          {/* Right: Morphing Interactive Cockpit */}
          <div className="lg:col-span-4 order-3">
            <OrbitCockpitPreview activeChapter={activeChapter} />
          </div>
        </div>
      </div>
    </section>
  );
}
