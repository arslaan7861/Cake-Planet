"use client";

import React, { useRef, useMemo } from "react";
import Link from "next/link";
import { MonthlyPriceInfo } from "@/features/flights";
import { Badge } from "@/components/ui/badge";
import { TrendingDown, Sparkles, ArrowUpRight } from "lucide-react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { prefersReducedMotion } from "@/lib/motion";
import { formatPrice } from "@/lib/currency";

interface PriceTrendMatrixProps {
  monthlyPrices: MonthlyPriceInfo[];
  fromIata?: string;
  toIata?: string;
}

export function PriceTrendMatrix({
  monthlyPrices,
  fromIata = "LHR",
  toIata = "DXB",
}: PriceTrendMatrixProps) {
  const chartRef = useRef<HTMLDivElement>(null);

  const { minPrice, maxPrice, avgPrice } = useMemo(() => {
    if (!monthlyPrices || monthlyPrices.length === 0) return { minPrice: 0, maxPrice: 1, avgPrice: 0 };
    const prices = monthlyPrices.map((p) => p.price);
    const min = Math.min(...prices);
    const max = Math.max(...prices);
    const avg = Math.round(prices.reduce((a, b) => a + b, 0) / prices.length);
    return { minPrice: min, maxPrice: max, avgPrice: avg };
  }, [monthlyPrices]);

  useGSAP(
    () => {
      if (prefersReducedMotion() || !chartRef.current) return;

      gsap.fromTo(
        ".price-trend-bar",
        { scaleY: 0, transformOrigin: "bottom center" },
        {
          scaleY: 1,
          stagger: 0.05,
          duration: 0.6,
          ease: "back.out(1.3)",
        }
      );
    },
    { scope: chartRef }
  );

  return (
    <div
      ref={chartRef}
      className="bg-card rounded-2xl border border-border/80 p-5 sm:p-7 space-y-6 shadow-xs"
    >
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-border/80 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="font-heading font-extrabold text-xl text-foreground">
              Historical Monthly Price Trends
            </h3>
            <Badge variant="outline" className="text-[11px] font-mono font-bold text-eco-green bg-eco-green/10 border-eco-green/30">
              <Sparkles className="size-2.5 mr-1" /> Best Month: {formatPrice(minPrice)}
            </Badge>
          </div>
          <p className="text-xs text-muted-foreground mt-0.5">
            Round-trip economy benchmark based on aggregated historical booking feeds.
          </p>
        </div>

        <div className="flex items-center gap-1.5 text-xs font-bold text-eco-green self-start sm:self-auto">
          <TrendingDown className="size-4" />
          <span>Annual Average: ~{formatPrice(avgPrice)}</span>
        </div>
      </div>

      {/* Bar Chart Visualization */}
      <div className="grid grid-cols-6 gap-2 sm:gap-4 items-end h-48 sm:h-52 pt-6 px-1 sm:px-4">
        {monthlyPrices.map((item) => {
          // Minimum bar height 20% for visual aesthetics
          const normalizedHeight = Math.max(
            22,
            Math.round(((item.price - minPrice * 0.7) / (maxPrice - minPrice * 0.7)) * 100)
          );
          const isCheapest = item.isCheapest || item.price === minPrice;
          const diffFromAvg = item.price - avgPrice;

          return (
            <Link
              key={item.month}
              href={`/flights?from=${fromIata}&to=${toIata}&adults=1&cabin=economy`}
              className="group flex flex-col items-center gap-2 h-full justify-end relative cursor-pointer"
            >
              {/* Tooltip on Hover */}
              <div className="absolute -top-10 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none bg-foreground text-background text-[10px] font-mono font-bold py-1 px-2 rounded whitespace-nowrap shadow-md z-20">
                {diffFromAvg < 0 ? `${formatPrice(Math.abs(diffFromAvg))} below avg` : diffFromAvg > 0 ? `+${formatPrice(diffFromAvg)} peak` : "Avg fare"}
              </div>

              {/* Price Label */}
              <span
                className={`text-xs sm:text-sm font-black font-mono tabular-nums transition-colors ${
                  isCheapest ? "text-eco-green" : "text-foreground group-hover:text-primary"
                }`}
              >
                {formatPrice(item.price)}
              </span>

              {/* Animated Bar */}
              <div
                style={{ height: `${normalizedHeight}%` }}
                className={`price-trend-bar w-full rounded-t-xl transition-all duration-200 relative overflow-hidden ${
                  isCheapest
                    ? "bg-eco-green shadow-xs"
                    : "bg-primary/20 group-hover:bg-primary/40"
                }`}
              >
                {isCheapest && (
                  <div className="absolute inset-x-0 top-0 h-1 bg-white/40" />
                )}
              </div>

              {/* Month Label */}
              <span
                className={`text-xs font-mono font-bold uppercase tracking-wider ${
                  isCheapest ? "text-eco-green font-black" : "text-muted-foreground group-hover:text-foreground"
                }`}
              >
                {item.month}
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}

