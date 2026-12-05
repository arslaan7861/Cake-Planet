"use client";

import * as React from "react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { PopularDeal, usePopularDealsQuery } from "@/features/flights";
import { PlaneTakeoff, ArrowRight, Sparkles, Sun, Leaf } from "lucide-react";
import { useGSAP } from "@gsap/react";
import { gsap, prefersReducedMotion, GSAP_EASING } from "@/lib/motion";
import { formatPrice } from "@/lib/currency";

type MoodCategory = "trending" | "beach" | "city" | "nature";

interface MoodTab {
  id: MoodCategory;
  label: string;
  icon: string;
}

const MOOD_TABS: MoodTab[] = [
  { id: "trending", label: "Trending Now", icon: "🔥" },
  { id: "beach", label: "Beach & Islands", icon: "🏖️" },
  { id: "city", label: "City Breaks", icon: "🏛️" },
  { id: "nature", label: "Nature & Alps", icon: "🏔️" },
];

export function PopularDealsGrid() {
  const [activeMood, setActiveMood] = React.useState<MoodCategory>("trending");
  const { data, isLoading } = usePopularDealsQuery("DEL");
  const deals: PopularDeal[] = data?.deals || [];
  const sectionRef = React.useRef<HTMLDivElement>(null);

  // GSAP ScrollTrigger Stagger Entrance
  useGSAP(
    () => {
      if (prefersReducedMotion() || isLoading || deals.length === 0 || !sectionRef.current) {
        return;
      }

      const cards = sectionRef.current.querySelectorAll(".gsap-mood-card");
      if (cards.length > 0) {
        gsap.fromTo(
          cards,
          { opacity: 0, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 0.5,
            stagger: 0.08,
            ease: GSAP_EASING.smooth,
            clearProps: "transform",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 85%",
              once: true,
            },
          }
        );
      }
    },
    { scope: sectionRef, dependencies: [isLoading, deals.length, activeMood] }
  );

  return (
    <section ref={sectionRef} className="space-y-6">
      {/* Header and Mood Selector */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-primary uppercase tracking-wider">
            <Sparkles className="size-3.5" />
            <span>Curated Flight Intelligence</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight font-heading text-foreground">
            Explore Destinations by Mood
          </h2>
          <p className="text-xs sm:text-sm text-muted-foreground">
            Live benchmarked round-trip rates with verified seasonal weather & carbon scores.
          </p>
        </div>

        {/* Category Mood Tabs */}
        <div className="flex items-center gap-1.5 p-1 bg-muted/70 rounded-2xl border border-border/70 overflow-x-auto scrollbar-none">
          {MOOD_TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveMood(tab.id)}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer min-h-[36px] ${
                activeMood === tab.id
                  ? "bg-card text-foreground shadow-xs font-bold"
                  : "text-muted-foreground hover:text-foreground hover:bg-card/50"
              }`}
            >
              <span>{tab.icon}</span>
              <span>{tab.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {isLoading
          ? Array.from({ length: 6 }).map((_, i) => (
              <div
                key={i}
                className="bg-card rounded-2xl border border-border/80 overflow-hidden shadow-xs animate-pulse"
              >
                <div className="h-48 w-full bg-muted" />
                <div className="p-4 space-y-2">
                  <div className="h-4 w-3/4 bg-muted rounded" />
                  <div className="h-3 w-1/2 bg-muted rounded" />
                </div>
              </div>
            ))
          : deals.map((deal) => (
              <Link
                key={deal.id}
                href={`/flights?from=${deal.origin.iata}&to=${deal.destination.iata}&dept=${deal.departureDate}&ret=${deal.returnDate}&adults=1&cabin=economy`}
                className="gsap-mood-card group block bg-card rounded-2xl border border-border/80 overflow-hidden shadow-xs hover:shadow-md hover:border-primary/50 transition-all duration-200"
              >
                {/* Image Thumbnail with Overlay Badges */}
                <div className="relative h-48 w-full bg-muted overflow-hidden">
                  <img
                    src={deal.destination.imageUrl}
                    alt={deal.destination.cityName}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />

                  {/* Top Badges */}
                  <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                    {deal.tag ? (
                      <Badge variant="deal" className="font-bold text-[11px] shadow-xs">
                        {deal.tag}
                      </Badge>
                    ) : (
                      <div />
                    )}

                    <div className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-black/50 backdrop-blur-md border border-white/15 text-white text-[11px] font-medium">
                      <Sun className="size-3 text-deal" />
                      <span>24°C • Ideal in Nov</span>
                    </div>
                  </div>

                  {/* City & Country Label */}
                  <div className="absolute bottom-3 left-3 right-3 text-white space-y-0.5">
                    <p className="text-lg font-bold font-heading leading-tight tracking-tight">
                      {deal.destination.cityName}
                    </p>
                    <div className="flex items-center justify-between text-xs text-white/80">
                      <span>{deal.destination.countryName}</span>
                      <span className="inline-flex items-center gap-1 text-[11px] text-eco-green font-medium">
                        <Leaf className="size-3" />
                        <span>-18% CO₂</span>
                      </span>
                    </div>
                  </div>
                </div>

                {/* Card Footer with Tabular Price */}
                <div className="p-4 flex items-center justify-between gap-3 bg-card">
                  <div className="space-y-0.5 min-w-0">
                    <p className="text-xs font-semibold text-muted-foreground flex items-center gap-1.5 truncate">
                      <PlaneTakeoff className="size-3.5 text-primary shrink-0" />
                      <span className="truncate">
                        {deal.isDirect ? "Direct flight" : "1 stop"} • {deal.carrier.name}
                      </span>
                    </p>
                    <p className="text-[11px] text-muted-foreground font-mono">
                      {deal.departureDate} – {deal.returnDate}
                    </p>
                  </div>

                  <div className="text-right shrink-0">
                    <p className="text-[10px] uppercase font-bold text-muted-foreground tracking-wider">
                      Round trip
                    </p>
                    <p className="text-xl font-black text-foreground font-mono leading-tight tabular-nums">
                      {formatPrice(deal.price, deal.currency)}
                    </p>
                  </div>
                </div>
              </Link>
            ))}
      </div>

      {/* Bottom Hub CTA */}
      <div className="flex justify-center pt-2">
        <Link
          href="/explore"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-muted/60 hover:bg-muted text-xs font-bold text-foreground border border-border/80 transition-all hover:border-primary/40 min-h-[44px]"
        >
          <span>Explore 140+ global destinations by fare matrix</span>
          <ArrowRight className="size-3.5 text-primary" />
        </Link>
      </div>
    </section>
  );
}
