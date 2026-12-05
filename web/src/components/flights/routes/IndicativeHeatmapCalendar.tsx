"use client";

import React, { useRef, useMemo } from "react";
import Link from "next/link";
import { DailyPrice } from "@/features/flights";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { prefersReducedMotion } from "@/lib/motion";
import { Badge } from "@/components/ui/badge";
import { Calendar as CalendarIcon, Sparkles, TrendingDown, ChevronRight, Plane } from "lucide-react";
import { formatPrice } from "@/lib/currency";

interface IndicativeHeatmapCalendarProps {
  origin: string;
  destination: string;
  selectedMonth: string; // "YYYY-MM"
  onMonthChange: (month: string) => void;
  availableMonths: string[];
  prices: DailyPrice[];
  isLoading?: boolean;
}

export function IndicativeHeatmapCalendar({
  origin,
  destination,
  selectedMonth,
  onMonthChange,
  availableMonths,
  prices,
  isLoading = false,
}: IndicativeHeatmapCalendarProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  // Compute Quantiles for Heatmap Color Coding
  const { minPrice, p33, p66 } = useMemo(() => {
    if (!prices || prices.length === 0) return { minPrice: 0, p33: 0, p66: 0 };
    const sorted = [...prices].map((p) => p.price).sort((a, b) => a - b);
    const min = sorted[0] || 0;
    const p33Val = sorted[Math.floor(sorted.length * 0.33)] || min;
    const p66Val = sorted[Math.floor(sorted.length * 0.66)] || sorted[sorted.length - 1] || min;
    return { minPrice: min, p33: p33Val, p66: p66Val };
  }, [prices]);

  // Compute Calendar Grid Layout (Gregorian Calendar with Mon-Sun)
  const calendarCells = useMemo(() => {
    if (!selectedMonth) return [];
    const [yearStr, monthStr] = selectedMonth.split("-");
    const year = parseInt(yearStr, 10);
    const monthIndex = parseInt(monthStr, 10) - 1; // 0-indexed

    const firstDay = new Date(year, monthIndex, 1);
    const totalDays = new Date(year, monthIndex + 1, 0).getDate();

    // In JS, getDay() returns 0 for Sunday, 1 for Monday ... 6 for Saturday
    // Convert to 0 for Monday ... 6 for Sunday
    const startWeekday = (firstDay.getDay() + 6) % 7;

    const cells: Array<{
      type: "empty" | "day";
      dayNum?: number;
      dateStr?: string;
      priceData?: DailyPrice;
    }> = [];

    // Empty lead cells
    for (let i = 0; i < startWeekday; i++) {
      cells.push({ type: "empty" });
    }

    // Days in Month
    for (let d = 1; d <= totalDays; d++) {
      const dateStr = `${year}-${String(monthIndex + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
      const priceData = prices?.find((p) => p.date === dateStr);
      cells.push({
        type: "day",
        dayNum: d,
        dateStr,
        priceData,
      });
    }

    return cells;
  }, [selectedMonth, prices]);

  // GSAP Month Change Animation
  useGSAP(
    () => {
      if (prefersReducedMotion() || !containerRef.current) return;

      gsap.fromTo(
        ".calendar-day-cell",
        { opacity: 0, scale: 0.94, y: 8 },
        {
          opacity: 1,
          scale: 1,
          y: 0,
          stagger: {
            each: 0.012,
            grid: "auto",
            from: "start",
          },
          duration: 0.35,
          ease: "power2.out",
        }
      );
    },
    { scope: containerRef, dependencies: [selectedMonth, isLoading] }
  );

  const weekDayHeaders = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

  return (
    <div
      ref={containerRef}
      className="bg-card rounded-2xl border border-border/80 p-5 sm:p-7 space-y-6 shadow-xs"
    >
      {/* Header & Month Selector */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-border/80 pb-5">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <h3 className="font-heading font-extrabold text-xl text-foreground flex items-center gap-2">
              <CalendarIcon className="size-5 text-primary" />
              Flexible Date Fare Radar: {origin} → {destination}
            </h3>
          </div>
          <p className="text-xs text-muted-foreground">
            Compare lowest estimated daily round-trip fares across the entire month.
          </p>
        </div>

        {/* Month Tabs */}
        <div className="flex items-center gap-1.5 p-1 bg-muted/70 rounded-xl overflow-x-auto scrollbar-none self-start lg:self-auto">
          {availableMonths.map((m) => {
            const [y, mon] = m.split("-");
            const label = new Date(parseInt(y, 10), parseInt(mon, 10) - 1, 1).toLocaleDateString(
              undefined,
              { month: "short", year: "numeric" }
            );
            const isSelected = selectedMonth === m;

            return (
              <button
                key={m}
                type="button"
                onClick={() => onMonthChange(m)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
                  isSelected
                    ? "bg-background text-foreground shadow-xs font-black"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Heatmap Legend */}
      <div className="flex flex-wrap items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-2 sm:gap-3 flex-wrap">
          <span className="text-[11px] font-bold text-muted-foreground uppercase tracking-wider">
            Fare Scale:
          </span>
          <span className="flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-eco-green/15 text-eco-green border border-eco-green/30 font-bold text-[11px]">
            <span className="size-2 rounded-full bg-eco-green" />
            Low Fare (≤ {formatPrice(p33 || minPrice)})
          </span>
          <span className="flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-background text-foreground border border-border/80 font-semibold text-[11px]">
            <span className="size-2 rounded-full bg-primary" />
            Typical Fare
          </span>
          <span className="flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-deal/15 text-deal border border-deal/30 font-bold text-[11px]">
            <span className="size-2 rounded-full bg-deal" />
            Peak Fare (≥ {formatPrice(p66 || minPrice)})
          </span>
        </div>

        {minPrice > 0 && (
          <div className="flex items-center gap-1.5 text-xs font-bold text-eco-green">
            <Sparkles className="size-3.5" />
            <span>Cheapest from {formatPrice(minPrice)}</span>
          </div>
        )}
      </div>

      {/* Gregorian Calendar Grid */}
      <div className="space-y-2">
        {/* Day-of-Week Column Headers */}
        <div className="grid grid-cols-7 gap-1.5 sm:gap-2 text-center text-xs font-bold text-muted-foreground py-1">
          {weekDayHeaders.map((day, idx) => {
            const isWeekend = idx >= 5;
            return (
              <div
                key={day}
                className={`py-1 rounded-md text-[11px] uppercase tracking-wider font-mono ${
                  isWeekend ? "text-primary/90 bg-primary/5 font-black" : "text-muted-foreground"
                }`}
              >
                {day}
              </div>
            );
          })}
        </div>

        {/* Day Cells Grid */}
        <div className="grid grid-cols-7 gap-1.5 sm:gap-2">
          {isLoading ? (
            Array.from({ length: 35 }).map((_, i) => (
              <div
                key={i}
                className="h-16 sm:h-20 rounded-xl bg-muted/40 animate-pulse border border-border/40"
              />
            ))
          ) : (
            calendarCells.map((cell, idx) => {
              if (cell.type === "empty") {
                return (
                  <div
                    key={`empty-${idx}`}
                    className="h-16 sm:h-20 rounded-xl bg-transparent opacity-20 border border-dashed border-border/30"
                  />
                );
              }

              const priceObj = cell.priceData;
              const priceVal = priceObj?.price;
              const isDirect = priceObj?.isDirect ?? true;

              let styleClasses = "bg-background/80 border-border/80 text-foreground hover:border-primary/50";
              let badgeText = "Direct";

              if (priceVal) {
                if (priceVal <= p33) {
                  styleClasses =
                    "bg-eco-green/10 border-eco-green/40 text-eco-green hover:border-eco-green hover:bg-eco-green/15";
                  badgeText = "Best Deal";
                } else if (priceVal >= p66) {
                  styleClasses =
                    "bg-deal/5 border-deal/30 text-deal hover:border-deal hover:bg-deal/10";
                  badgeText = "Peak";
                }
              }

              const isWeekendDay = idx % 7 >= 5;

              return (
                <Link
                  key={cell.dateStr}
                  href={`/flights?from=${origin}&to=${destination}&dept=${cell.dateStr}&adults=1&cabin=economy`}
                  className={`calendar-day-cell group relative flex flex-col justify-between p-2 sm:p-2.5 h-16 sm:h-20 rounded-xl border transition-all duration-200 cursor-pointer ${styleClasses} ${
                    isWeekendDay ? "shadow-2xs" : ""
                  }`}
                >
                  {/* Top Row: Day Number & Direct Indicator */}
                  <div className="flex items-center justify-between">
                    <span
                      className={`text-xs sm:text-sm font-black font-mono leading-none ${
                        isWeekendDay ? "text-primary font-black" : "text-foreground/90"
                      }`}
                    >
                      {cell.dayNum}
                    </span>

                    {priceVal && (
                      <span className="size-1.5 rounded-full bg-primary/70 shrink-0" title={isDirect ? "Direct Flight" : "Connecting Flight"} />
                    )}
                  </div>

                  {/* Bottom Row: Price & Micro-Badge */}
                  <div className="space-y-0.5 text-left sm:text-right">
                    {priceVal ? (
                      <>
                        <p className="text-xs sm:text-sm font-black font-mono tabular-nums leading-none">
                          {formatPrice(priceVal)}
                        </p>
                        <span className="hidden sm:block text-[9px] font-mono uppercase tracking-tight text-muted-foreground/80 leading-none">
                          {badgeText}
                        </span>
                      </>
                    ) : (
                      <span className="text-[10px] font-mono text-muted-foreground">--</span>
                    )}
                  </div>
                </Link>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
