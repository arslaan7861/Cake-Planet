"use client";

import * as React from "react";
import { SortCriterion } from "@/types/flight";
import { Sparkles, Tag, Zap } from "lucide-react";
import { formatFlightDuration } from "@/features/flights";
import { useGSAP } from "@gsap/react";
import { gsap, prefersReducedMotion, GSAP_EASING } from "@/lib/motion";

interface SortRibbonProps {
  currentSort: SortCriterion;
  onSortChange: (sort: SortCriterion) => void;
  cheapestPrice?: number;
  fastestDuration?: number;
  bestPrice?: number;
}

export function SortRibbon({
  currentSort,
  onSortChange,
  cheapestPrice,
  fastestDuration,
  bestPrice,
}: SortRibbonProps) {
  const containerRef = React.useRef<HTMLDivElement>(null);
  const activePillRef = React.useRef<HTMLDivElement>(null);

  const options: {
    id: SortCriterion;
    label: string;
    sublabel: string;
    icon: React.ReactNode;
  }[] = [
    {
      id: "best",
      label: "Best",
      sublabel: bestPrice ? `$${bestPrice}` : "Recommended",
      icon: <Sparkles className="size-3.5" />,
    },
    {
      id: "cheapest",
      label: "Cheapest",
      sublabel: cheapestPrice ? `$${cheapestPrice}` : "Lowest fare",
      icon: <Tag className="size-3.5" />,
    },
    {
      id: "fastest",
      label: "Fastest",
      sublabel: fastestDuration ? formatFlightDuration(fastestDuration) : "Quickest",
      icon: <Zap className="size-3.5" />,
    },
  ];

  const activeIndex = options.findIndex((o) => o.id === currentSort);

  // GSAP Sliding Active Indicator Pill
  useGSAP(
    () => {
      if (!containerRef.current || !activePillRef.current || prefersReducedMotion()) {
        return;
      }

      const buttons = containerRef.current.querySelectorAll(".sort-tab-button");
      const targetButton = buttons[activeIndex] as HTMLElement;

      if (targetButton) {
        gsap.to(activePillRef.current, {
          x: targetButton.offsetLeft,
          width: targetButton.offsetWidth,
          duration: 0.3,
          ease: GSAP_EASING.snappy,
        });
      }
    },
    { scope: containerRef, dependencies: [activeIndex] }
  );

  return (
    <div
      ref={containerRef}
      className="relative grid grid-cols-3 gap-1.5 bg-card p-1.5 rounded-2xl border border-border/80 shadow-xs"
    >
      {/* Sliding Active Background Pill */}
      <div
        ref={activePillRef}
        className="absolute top-1.5 bottom-1.5 left-0 rounded-xl bg-primary/10 border border-primary/50 pointer-events-none transition-opacity shadow-xs"
        style={{
          width: `${100 / 3}%`,
          opacity: prefersReducedMotion() ? 0 : 1,
        }}
      />

      {options.map((opt, i) => {
        const isActive = currentSort === opt.id;
        return (
          <button
            key={opt.id}
            type="button"
            onClick={() => onSortChange(opt.id)}
            className={`sort-tab-button relative z-10 flex flex-col items-center justify-center py-2.5 px-3 rounded-xl transition-all text-center cursor-pointer min-h-[48px] ${
              isActive
                ? "text-primary font-bold"
                : "text-muted-foreground hover:text-foreground hover:bg-muted/40"
            }`}
          >
            <div className="flex items-center gap-1.5">
              <span className={isActive ? "text-primary" : "text-muted-foreground"}>
                {opt.icon}
              </span>
              <span className="text-xs sm:text-sm font-bold tracking-tight">
                {opt.label}
              </span>
            </div>
            <span className="text-[11px] font-mono font-semibold mt-0.5 tabular-nums">
              {opt.sublabel}
            </span>
          </button>
        );
      })}
    </div>
  );
}
