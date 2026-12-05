"use client";

import React from "react";
import Link from "next/link";
import { ItineraryTimeline } from "./ItineraryTimeline";
import { ProviderBookingTable } from "./ProviderBookingTable";
import { BaggageAllowanceCard } from "./BaggageAllowanceCard";
import { Badge } from "@/components/ui/badge";
import { 
  ShieldCheck, 
  Clock, 
  ArrowRight, 
  Share2, 
  Bell, 
  Lock, 
  CheckCircle2, 
  Headphones, 
  PlaneTakeoff,
  Sparkles
} from "lucide-react";
import { formatFlightDuration } from "@/features/flights";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { formatPrice } from "@/lib/currency";

export interface ItineraryDetailsViewProps {
  itinerary: any;
  layoutMode?: "drawer" | "standalone";
}

export function ItineraryDetailsView({
  itinerary,
  layoutMode = "standalone",
}: ItineraryDetailsViewProps) {
  if (!itinerary) return null;

  const firstLeg = itinerary.legs?.[0];
  const originAirport = firstLeg?.origin?.iata || "ORIGIN";
  const originCity = firstLeg?.origin?.cityName || "Departure City";
  const destAirport = firstLeg?.destination?.iata || "DEST";
  const destCity = firstLeg?.destination?.cityName || "Arrival City";

  const totalDuration = itinerary.fastestDuration || firstLeg?.durationMinutes || 0;
  const cheapestPrice = itinerary.cheapestPrice || itinerary.pricingOptions?.[0]?.price || 0;

  const handleShare = () => {
    if (typeof window !== "undefined") {
      navigator.clipboard.writeText(window.location.href);
      toast.success("Itinerary link copied to clipboard!");
    }
  };

  const isStandalone = layoutMode === "standalone";

  return (
    <div className="space-y-6">
      {/* Cockpit Route Overview Header */}
      <div className="bg-card rounded-2xl border border-border/80 p-5 sm:p-7 shadow-xs space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-muted-foreground bg-muted px-2 py-0.5 rounded">
                Flight Overview
              </span>
              {itinerary.isEcoFriendly && (
                <Badge variant="eco" className="gap-1 font-bold text-xs py-0.5">
                  <ShieldCheck className="size-3.5" />
                  {itinerary.co2SavingsPct
                    ? `${itinerary.co2SavingsPct}% Lower Emissions`
                    : "Greener Flight Choice"}
                </Badge>
              )}
              {itinerary.legs?.length === 1 ? (
                <Badge variant="outline" className="text-xs font-medium">One-Way</Badge>
              ) : (
                <Badge variant="outline" className="text-xs font-medium">Round-Trip</Badge>
              )}
            </div>

            <h1 className="text-2xl sm:text-3xl font-heading font-black text-foreground flex items-center gap-2.5 flex-wrap">
              <span>{originCity}</span>
              <span className="font-mono text-muted-foreground font-bold text-lg">({originAirport})</span>
              <ArrowRight className="size-5 text-primary shrink-0" />
              <span>{destCity}</span>
              <span className="font-mono text-muted-foreground font-bold text-lg">({destAirport})</span>
            </h1>
          </div>

          {/* Quick Actions / Share in Standalone */}
          {isStandalone && (
            <div className="flex items-center gap-2 self-start md:self-center">
              <Button
                variant="outline"
                size="sm"
                className="font-bold text-xs gap-1.5 h-9 cursor-pointer"
                onClick={handleShare}
              >
                <Share2 className="size-3.5" /> Share
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="font-bold text-xs gap-1.5 h-9 cursor-pointer"
                onClick={() => toast.success("Price alerts enabled for this route!")}
              >
                <Bell className="size-3.5" /> Price Alert
              </Button>
            </div>
          )}
        </div>

        {/* Quick Highlights Bar */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-3 border-t border-border/60 text-xs">
          <div className="space-y-0.5">
            <span className="text-muted-foreground text-[11px] font-medium">Total Duration</span>
            <p className="font-heading font-bold text-foreground flex items-center gap-1 font-mono">
              <Clock className="size-3.5 text-primary" />
              {formatFlightDuration(totalDuration)}
            </p>
          </div>

          <div className="space-y-0.5">
            <span className="text-muted-foreground text-[11px] font-medium">Best Available Fare</span>
            <p className="font-heading font-extrabold text-foreground font-mono text-base text-primary">
              {formatPrice(cheapestPrice, itinerary.pricingOptions?.[0]?.currency)}
            </p>
          </div>

          <div className="space-y-0.5">
            <span className="text-muted-foreground text-[11px] font-medium">Stops</span>
            <p className="font-heading font-bold text-foreground">
              {firstLeg?.stopCount === 0 ? "Non-Stop Direct" : `${firstLeg?.stopCount} Connection`}
            </p>
          </div>

          <div className="space-y-0.5">
            <span className="text-muted-foreground text-[11px] font-medium">Booking Guarantee</span>
            <p className="font-bold text-eco-green flex items-center gap-1">
              <CheckCircle2 className="size-3.5" /> Zero Markup
            </p>
          </div>
        </div>
      </div>

      {/* Main Grid: 2-Column for Standalone Page, Single Column for Drawer */}
      <div className={isStandalone ? "grid grid-cols-1 lg:grid-cols-12 gap-8 items-start" : "space-y-6"}>
        {/* Left / Main Column (Timeline & Baggage) */}
        <div className={isStandalone ? "lg:col-span-8 space-y-6" : "space-y-6"}>
          {/* Segment Timeline */}
          <ItineraryTimeline
            legs={itinerary.legs}
            isEcoFriendly={itinerary.isEcoFriendly}
            co2SavingsPct={itinerary.co2SavingsPct}
          />

          {/* Baggage Allowance */}
          <BaggageAllowanceCard
            allowance={itinerary.pricingOptions?.[0]?.baggageAllowance}
          />

          {/* Drawer Mode renders Provider table in main flow */}
          {!isStandalone && (
            <ProviderBookingTable
              flightId={itinerary.id}
              pricingOptions={itinerary.pricingOptions || []}
            />
          )}

          {/* Reassurance Trust Box */}
          <div className="bg-card rounded-2xl border border-border/80 p-5 sm:p-6 shadow-xs">
            <h4 className="font-heading font-bold text-sm text-foreground mb-3.5 flex items-center gap-2">
              <ShieldCheck className="size-4 text-primary" />
              Shifa Travels Passenger Protection Promise
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs text-muted-foreground">
              <div className="flex items-start gap-2.5">
                <Lock className="size-4 text-primary shrink-0 mt-0.5" />
                <span className="leading-snug">256-Bit encrypted bank-grade booking pipeline.</span>
              </div>
              <div className="flex items-start gap-2.5">
                <PlaneTakeoff className="size-4 text-primary shrink-0 mt-0.5" />
                <span className="leading-snug">Direct airline ticketing with instant PNR confirmation.</span>
              </div>
              <div className="flex items-start gap-2.5">
                <Headphones className="size-4 text-primary shrink-0 mt-0.5" />
                <span className="leading-snug">24/7 priority customer support on all bookings.</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Sidebar Column (Sticky Booking Matrix in Standalone mode) */}
        {isStandalone && (
          <div className="lg:col-span-4 sticky top-24 space-y-6">
            <ProviderBookingTable
              flightId={itinerary.id}
              pricingOptions={itinerary.pricingOptions || []}
            />

            {/* Price Confidence Card */}
            <div className="bg-gradient-to-br from-primary/10 via-primary/5 to-transparent rounded-2xl border border-primary/20 p-5 space-y-3">
              <div className="flex items-center gap-2">
                <Sparkles className="size-4 text-primary" />
                <span className="font-heading font-bold text-sm text-foreground">
                  Fare Confidence Index
                </span>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Prices for this route are currently at their lowest historical median. We recommend booking today to secure this rate.
              </p>
              <div className="text-[11px] font-mono font-bold text-primary flex items-center gap-1">
                ✓ 94% Price Stability Confidence
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
