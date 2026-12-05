"use client";

import React, { useState, useRef, useMemo } from "react";
import Link from "next/link";
import { PopularDeal } from "@/features/flights";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { PlaneTakeoff, Clock, ArrowRight, Sparkles, Filter, ShieldCheck, MapPin } from "lucide-react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { prefersReducedMotion } from "@/lib/motion";
import { formatPrice } from "@/lib/currency";

interface DeparturesBoardProps {
  originIata: string;
  originName: string;
  deals: PopularDeal[];
}

export function DeparturesBoard({ originIata, originName, deals }: DeparturesBoardProps) {
  const [selectedBucket, setSelectedBucket] = useState<"all" | "under_100" | "under_250" | "long_haul">("all");
  const tableRef = useRef<HTMLDivElement>(null);

  const filteredDeals = useMemo(() => {
    if (selectedBucket === "under_100") {
      return deals.filter((d) => d.price <= 10000 || d.price <= 100);
    }
    if (selectedBucket === "under_250") {
      return deals.filter((d) => (d.price > 100 && d.price <= 250) || (d.price > 10000 && d.price <= 25000));
    }
    if (selectedBucket === "long_haul") {
      return deals.filter((d) => d.price > 250 && d.price > 25000);
    }
    return deals;
  }, [deals, selectedBucket]);

  useGSAP(
    () => {
      if (prefersReducedMotion() || !tableRef.current) return;

      gsap.from(".departures-row", {
        y: 10,
        opacity: 0,
        stagger: 0.04,
        duration: 0.35,
        ease: "power2.out",
      });
    },
    { scope: tableRef, dependencies: [selectedBucket] }
  );

  return (
    <div className="bg-card rounded-2xl border border-border/80 p-5 sm:p-7 space-y-6 shadow-xs">
      {/* Tactical Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-border/80 pb-5">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="size-2.5 rounded-full bg-eco-green animate-pulse" />
            <h3 className="font-heading font-black text-xl text-foreground flex items-center gap-2">
              <PlaneTakeoff className="size-5 text-primary" />
              Live Departure Fares Radar ({originIata})
            </h3>
          </div>
          <p className="text-xs text-muted-foreground">
            Real-time low-fare intelligence for scheduled direct and popular routes departing {originName}.
          </p>
        </div>

        {/* Filter Buckets */}
        <div className="flex items-center gap-1.5 p-1 bg-muted/60 rounded-xl overflow-x-auto scrollbar-none self-start sm:self-auto">
          <button
            type="button"
            onClick={() => setSelectedBucket("all")}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
              selectedBucket === "all"
                ? "bg-background text-foreground shadow-xs font-black"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            All Deals ({deals.length})
          </button>
          <button
            type="button"
            onClick={() => setSelectedBucket("under_100")}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
              selectedBucket === "under_100"
                ? "bg-background text-foreground shadow-xs font-black"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            Short-Haul
          </button>
          <button
            type="button"
            onClick={() => setSelectedBucket("under_250")}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
              selectedBucket === "under_250"
                ? "bg-background text-foreground shadow-xs font-black"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            Regional
          </button>
          <button
            type="button"
            onClick={() => setSelectedBucket("long_haul")}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
              selectedBucket === "long_haul"
                ? "bg-background text-foreground shadow-xs font-black"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            Long-Haul
          </button>
        </div>
      </div>

      {/* Departures Table Stream */}
      <div ref={tableRef} className="space-y-3">
        {filteredDeals.length === 0 ? (
          <div className="p-8 text-center text-sm text-muted-foreground">
            No routes matching the selected price filter. Try switching categories.
          </div>
        ) : (
          filteredDeals.map((deal) => (
            <div
              key={deal.id}
              className="departures-row p-4 sm:p-4.5 rounded-xl border border-border/70 bg-background/60 hover:border-primary/40 hover:bg-background transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              {/* Destination & Airline Info */}
              <div className="flex items-start gap-3.5">
                <div className="size-11 rounded-xl bg-muted border border-border/70 flex items-center justify-center font-mono font-black text-xs text-foreground shrink-0 mt-0.5">
                  {deal.destination.iata}
                </div>

                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-heading font-bold text-base text-foreground">
                      {deal.destination.cityName}, {deal.destination.countryName}
                    </span>
                    {deal.isDirect && (
                      <Badge variant="secondary" className="text-[10px] py-0 px-2 font-bold bg-eco-green/15 text-eco-green border-eco-green/20">
                        Direct
                      </Badge>
                    )}
                    {deal.tag && (
                      <Badge variant="outline" className="text-[10px] py-0 px-1.5 font-medium text-muted-foreground">
                        {deal.tag}
                      </Badge>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground font-mono">
                    <span className="flex items-center gap-1 text-foreground font-semibold">
                      <PlaneTakeoff className="size-3 text-primary" />
                      {deal.carrier.name} ({deal.carrier.iata})
                    </span>
                    <span>•</span>
                    <span>Dates: {deal.departureDate} ➔ {deal.returnDate}</span>
                  </div>
                </div>
              </div>

              {/* Price & Booking Button */}
              <div className="flex items-center justify-between sm:justify-end gap-4 pt-3 sm:pt-0 border-t sm:border-t-0 border-border/60">
                <div className="text-left sm:text-right">
                  <span className="text-[11px] text-muted-foreground font-medium">round-trip from</span>
                  <p className="text-2xl font-black text-foreground font-mono leading-none tabular-nums">
                    {formatPrice(deal.price, deal.currency)}
                  </p>
                </div>

                <Link
                  href={`/flights?from=${originIata}&to=${deal.destination.iata}&dept=${deal.departureDate}&ret=${deal.returnDate}&adults=1&cabin=economy`}
                >
                  <Button size="default" className="font-bold gap-1 px-5 h-10 cursor-pointer shadow-2xs">
                    <span>Search</span>
                    <ArrowRight className="size-3.5" />
                  </Button>
                </Link>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
