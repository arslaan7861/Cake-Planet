"use client";

import * as React from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { formatFlightDuration } from "@/features/flights";
import { DenormalizedItinerary, FlightSegmentModal } from "./FlightSegmentModal";
import {
  ChevronRight,
  Leaf,
  Luggage,
  Plane,
  Sparkles,
  Info,
} from "lucide-react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { formatPrice } from "@/lib/currency";

interface FlightCardProps {
  itinerary: DenormalizedItinerary;
}

export function FlightCard({ itinerary }: FlightCardProps) {
  const [isModalOpen, setIsModalOpen] = React.useState(false);

  const outboundLeg = itinerary.legs[0];
  if (!outboundLeg) return null;

  const firstSeg = outboundLeg.segments[0];
  const lastSeg = outboundLeg.segments[outboundLeg.segments.length - 1];

  const depTime = firstSeg?.departureTime
    ? new Date(firstSeg.departureTime).toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      })
    : "--:--";

  const arrTime = lastSeg?.arrivalTime
    ? new Date(lastSeg.arrivalTime).toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      })
    : "--:--";

  const carrier = firstSeg?.marketingCarrier;
  const isDirect = outboundLeg.stopCount === 0;

  return (
    <>
      <div className="flight-card-item group bg-card rounded-2xl border border-border/80 shadow-xs hover:border-primary/50 hover:shadow-md transition-all p-5 space-y-4">
        {/* Top Intelligence & Trust Ribbon */}
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs border-b border-border/60 pb-3">
          <div className="flex items-center gap-2 flex-wrap">
            {/* Eco Emissions Badge */}
            {itinerary.isEcoFriendly && (
              <Badge variant="eco" className="gap-1 py-0.5 px-2.5 font-bold shadow-xs">
                <Leaf className="size-3" />
                <span>
                  {itinerary.co2SavingsPct
                    ? `${itinerary.co2SavingsPct}% less CO₂`
                    : "Greener Choice"}
                </span>
              </Badge>
            )}

            {/* Score / Deal Tag */}
            {itinerary.bestScore >= 8.8 && (
              <Badge variant="deal" className="py-0.5 px-2.5 font-bold shadow-xs flex items-center gap-1">
                <Sparkles className="size-3" />
                <span>Top Pick</span>
              </Badge>
            )}

            {/* Luggage Tag */}
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-muted text-muted-foreground text-[11px] font-medium border border-border/60">
              <Luggage className="size-3 text-foreground/70" />
              <span>Cabin bag included</span>
            </span>
          </div>

          <div className="text-xs font-medium text-muted-foreground">
            <span className="font-semibold text-foreground font-mono">
              {itinerary.pricingOptions.length}
            </span>{" "}
            {itinerary.pricingOptions.length === 1 ? "provider option" : "provider options"}
          </div>
        </div>

        {/* Main Flight Row */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          {/* Outbound Leg Flight Info */}
          <div className="flex items-center gap-4 flex-1 min-w-0">
            {/* Carrier Avatar */}
            <div className="size-12 rounded-2xl bg-muted/60 border border-border/70 flex items-center justify-center shrink-0 overflow-hidden font-mono font-black text-xs text-foreground shadow-xs">
              {carrier?.logoUrl ? (
                <img
                  src={carrier.logoUrl}
                  alt={carrier.name || "Airline"}
                  className="w-full h-full object-contain p-1"
                />
              ) : (
                carrier?.iata || "AIR"
              )}
            </div>

            {/* Timeline Matrix */}
            <div className="flex-1 grid grid-cols-1 sm:grid-cols-3 items-center gap-3">
              {/* Origin */}
              <div>
                <span className="text-xl sm:text-2xl font-black text-foreground font-mono tabular-nums tracking-tight">
                  {depTime}
                </span>
                <p className="text-xs font-bold text-muted-foreground flex items-center gap-1">
                  <span>{outboundLeg.origin?.iata || "ORIG"}</span>
                  <span className="font-normal text-muted-foreground/80 truncate">
                    {outboundLeg.origin?.cityName}
                  </span>
                </p>
              </div>

              {/* Duration & Stop Timeline Graphic */}
              <div className="text-center space-y-1.5 py-1">
                <span className="text-xs font-semibold text-muted-foreground font-mono tabular-nums">
                  {formatFlightDuration(outboundLeg.durationMinutes)}
                </span>

                <div className="relative flex items-center justify-center">
                  <div className="w-full h-0.5 bg-border" />

                  {/* Stop Marker Dots */}
                  {!isDirect && (
                    <div className="absolute inset-0 flex items-center justify-center gap-6">
                      <Popover>
                        <PopoverTrigger
                          className="size-3.5 rounded-full bg-deal border-2 border-card flex items-center justify-center shadow-xs cursor-pointer hover:scale-125 transition-transform"
                          title="View Layover Details"
                        >
                          <span className="size-1 rounded-full bg-white" />
                        </PopoverTrigger>
                        <PopoverContent className="w-64 p-3 text-xs space-y-1 rounded-2xl shadow-xl">
                          <p className="font-bold text-foreground flex items-center gap-1">
                            <Info className="size-3.5 text-primary" />
                            <span>Connecting Layover</span>
                          </p>
                          <p className="text-muted-foreground">
                            {outboundLeg.stopCount === 1 ? "1 stop transfer" : `${outboundLeg.stopCount} stops connection`}
                          </p>
                        </PopoverContent>
                      </Popover>
                    </div>
                  )}

                  {/* Center Flight Icon */}
                  <div className="absolute flex items-center justify-center group-hover:translate-x-1 transition-transform">
                    <Plane className="size-3.5 text-primary rotate-90" />
                  </div>
                </div>

                <p
                  className={`text-[11px] font-bold ${
                    isDirect ? "text-eco-green" : "text-deal"
                  }`}
                >
                  {isDirect
                    ? "Direct flight"
                    : `${outboundLeg.stopCount} ${
                        outboundLeg.stopCount === 1 ? "stop transfer" : "stops"
                      }`}
                </p>
              </div>

              {/* Destination */}
              <div className="sm:text-right">
                <span className="text-xl sm:text-2xl font-black text-foreground font-mono tabular-nums tracking-tight">
                  {arrTime}
                </span>
                <p className="text-xs font-bold text-muted-foreground flex items-center sm:justify-end gap-1">
                  <span>{outboundLeg.destination?.iata || "DEST"}</span>
                  <span className="font-normal text-muted-foreground/80 truncate">
                    {outboundLeg.destination?.cityName}
                  </span>
                </p>
              </div>
            </div>
          </div>

          {/* Pricing & CTA Column */}
          <div className="flex items-center md:flex-col items-end justify-between border-t md:border-t-0 md:border-l border-border/80 pt-3 md:pt-0 md:pl-6 shrink-0 gap-2">
            <div className="space-y-0.5 md:text-right">
              <span className="text-[10px] uppercase font-bold text-muted-foreground tracking-wider">
                Total from
              </span>
              <p className="text-2xl sm:text-3xl font-black text-foreground font-mono leading-none tabular-nums">
                {formatPrice(itinerary.cheapestPrice, itinerary.pricingOptions?.[0]?.currency)}
              </p>
            </div>

            <Button
              size="sm"
              onClick={() => setIsModalOpen(true)}
              className="font-bold gap-1 mt-1 cursor-pointer min-h-[44px] px-5 rounded-xl shadow-xs active:scale-95 transition-transform"
            >
              <span>Select Deal</span>
              <ChevronRight className="size-4" />
            </Button>
          </div>
        </div>
      </div>

      {/* Segment Detail Modal / Drawer */}
      <FlightSegmentModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        itinerary={itinerary}
      />
    </>
  );
}
