"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, Plane, ShieldCheck, Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface StickyRouteSearchCtaProps {
  fromCity: string;
  fromIata: string;
  toCity: string;
  toIata: string;
  lowestPrice?: number;
}

export function StickyRouteSearchCta({
  fromCity,
  fromIata,
  toCity,
  toIata,
  lowestPrice,
}: StickyRouteSearchCtaProps) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Reveal after user scrolls down 360px
      if (window.scrollY > 360) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-4 inset-x-3 sm:inset-x-6 z-40 max-w-4xl mx-auto transition-all duration-300 animate-in fade-in slide-in-from-bottom-5">
      <div className="bg-card/95 backdrop-blur-md border border-border/90 rounded-2xl p-3 sm:p-4 shadow-xl flex items-center justify-between gap-4">
        {/* Route Info */}
        <div className="flex items-center gap-3 min-w-0">
          <div className="size-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
            <Plane className="size-5 rotate-45" />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className="font-heading font-black text-sm sm:text-base text-foreground truncate">
                {fromCity} ({fromIata}) ➔ {toCity} ({toIata})
              </span>
              <Badge variant="outline" className="hidden sm:inline-flex text-[10px] font-bold text-eco-green border-eco-green/30 bg-eco-green/10">
                <ShieldCheck className="size-2.5 mr-0.5" /> Direct
              </Badge>
            </div>
            <p className="text-xs text-muted-foreground truncate">
              {lowestPrice ? (
                <span>Round-trip from <strong className="font-mono text-foreground font-extrabold text-sm">${lowestPrice}</strong></span>
              ) : (
                "Search live rates across all airlines"
              )}
            </p>
          </div>
        </div>

        {/* CTA Action */}
        <Link
          href={`/flights?from=${fromIata}&to=${toIata}&adults=1&cabin=economy`}
          className="shrink-0"
        >
          <Button size="default" className="font-bold gap-1.5 px-5 h-11 shadow-xs cursor-pointer">
            <span className="hidden sm:inline">Check Live Fares</span>
            <span className="sm:hidden">Book Now</span>
            <ArrowRight className="size-4" />
          </Button>
        </Link>
      </div>
    </div>
  );
}
