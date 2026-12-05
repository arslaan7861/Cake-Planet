"use client";

import * as React from "react";
import Link from "next/link";
import { TrendingDown, Activity, ArrowRight } from "lucide-react";
import { useGSAP } from "@gsap/react";
import { gsap, prefersReducedMotion, GSAP_EASING } from "@/lib/motion";
import { formatPrice } from "@/lib/currency";

interface LiveFareItem {
  id: string;
  from: string;
  fromCity: string;
  to: string;
  toCity: string;
  price: number;
  originalPrice?: number;
  dropPct?: number;
  carrier: string;
  dates: string;
}

const LIVE_FARES: LiveFareItem[] = [
  {
    id: "1",
    from: "DEL",
    fromCity: "New Delhi",
    to: "BOM",
    toCity: "Mumbai",
    price: 3499,
    originalPrice: 4800,
    dropPct: 27,
    carrier: "IndiGo",
    dates: "Nov 12 - Nov 19",
  },
  {
    id: "2",
    from: "BOM",
    fromCity: "Mumbai",
    to: "GOI",
    toCity: "Goa",
    price: 2899,
    originalPrice: 3900,
    dropPct: 25,
    carrier: "IndiGo",
    dates: "Nov 15 - Nov 20",
  },
  {
    id: "3",
    from: "BLR",
    fromCity: "Bengaluru",
    to: "DEL",
    toCity: "New Delhi",
    price: 4199,
    originalPrice: 5800,
    dropPct: 28,
    carrier: "Air India",
    dates: "Nov 18 - Nov 25",
  },
  {
    id: "4",
    from: "DEL",
    fromCity: "New Delhi",
    to: "DXB",
    toCity: "Dubai",
    price: 16499,
    originalPrice: 21500,
    dropPct: 23,
    carrier: "Emirates",
    dates: "Dec 03 - Dec 10",
  },
  {
    id: "5",
    from: "HYD",
    fromCity: "Hyderabad",
    to: "BLR",
    toCity: "Bengaluru",
    price: 2499,
    originalPrice: 3400,
    dropPct: 26,
    carrier: "Akasa Air",
    dates: "Nov 22 - Nov 28",
  },
  {
    id: "6",
    from: "DEL",
    fromCity: "New Delhi",
    to: "SXR",
    toCity: "Srinagar",
    price: 4890,
    originalPrice: 6500,
    dropPct: 25,
    carrier: "SpiceJet",
    dates: "Nov 10 - Nov 16",
  },
  {
    id: "7",
    from: "MAA",
    fromCity: "Chennai",
    to: "SIN",
    toCity: "Singapore",
    price: 14800,
    originalPrice: 19200,
    dropPct: 23,
    carrier: "Singapore Airlines",
    dates: "Jan 10 - Jan 18",
  },
];

export function LiveFareTicker() {
  const containerRef = React.useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion() || !containerRef.current) return;

      gsap.fromTo(
        containerRef.current,
        { opacity: 0, y: 15 },
        {
          opacity: 1,
          y: 0,
          duration: 0.5,
          ease: GSAP_EASING.smooth,
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 90%",
            once: true,
          },
        }
      );
    },
    { scope: containerRef }
  );

  return (
    <section
      ref={containerRef}
      aria-label="Live Market Pulse & Price Drops"
      className="bg-card rounded-2xl border border-border/80 shadow-xs p-3.5 sm:p-4"
    >
      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-3">
        {/* Header Indicator */}
        <div className="flex items-center gap-2.5 shrink-0 px-2">
          <span className="relative flex size-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-eco-green opacity-75" />
            <span className="relative inline-flex rounded-full size-2.5 bg-eco-green" />
          </span>
          <div className="flex items-center gap-1.5">
            <Activity className="size-3.5 text-primary" />
            <span className="text-xs font-bold font-heading text-foreground tracking-tight">
              Live Fare Drops
            </span>
          </div>
          <span className="text-[10px] text-muted-foreground bg-muted px-2 py-0.5 rounded-full font-mono">
            Real-Time GDS Index
          </span>
        </div>

        {/* Scrollable Horizontal Ticker Items */}
        <div className="flex items-center gap-3 overflow-x-auto w-full pb-1 pt-0.5 scrollbar-none">
          {LIVE_FARES.map((item) => (
            <Link
              key={item.id}
              href={`/flights?from=${item.from}&to=${item.to}&adults=1&cabin=economy`}
              className="group shrink-0 flex items-center gap-3 px-3.5 py-2 rounded-xl bg-muted/40 hover:bg-muted/80 border border-border/60 hover:border-primary/40 transition-all cursor-pointer min-h-[44px]"
            >
              <div className="space-y-0.5">
                <div className="flex items-center gap-1.5 text-xs font-bold text-foreground">
                  <span>{item.fromCity}</span>
                  <span className="text-muted-foreground">➔</span>
                  <span>{item.toCity}</span>
                </div>
                <p className="text-[10px] text-muted-foreground">
                  {item.carrier} • {item.dates}
                </p>
              </div>

              <div className="flex items-center gap-2 pl-2 border-l border-border/60">
                <div className="text-right">
                  <span className="font-mono font-black text-sm text-foreground tabular-nums">
                    {formatPrice(item.price)}
                  </span>
                  {item.dropPct && (
                    <div className="flex items-center gap-0.5 text-[10px] font-bold text-eco-green font-mono">
                      <TrendingDown className="size-2.5" />
                      <span>-{item.dropPct}%</span>
                    </div>
                  )}
                </div>
                <ArrowRight className="size-3 text-muted-foreground group-hover:text-primary group-hover:translate-x-0.5 transition-transform" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
