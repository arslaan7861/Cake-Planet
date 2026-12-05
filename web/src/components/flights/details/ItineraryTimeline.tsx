"use client";

import React, { useRef } from "react";
import { formatFlightDuration } from "@/features/flights";
import { 
  Plane, 
  Clock, 
  ShieldCheck, 
  AlertTriangle, 
  Moon, 
  Wifi, 
  Zap, 
  Maximize2, 
  Utensils, 
  Luggage,
  MapPin
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { prefersReducedMotion } from "@/lib/motion";

interface ItineraryTimelineProps {
  legs: any[];
  isEcoFriendly?: boolean;
  co2SavingsPct?: number;
}

export function ItineraryTimeline({
  legs,
  isEcoFriendly,
  co2SavingsPct,
}: ItineraryTimelineProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion() || !containerRef.current) return;

      gsap.from(".timeline-station-card", {
        y: 16,
        opacity: 0,
        stagger: 0.1,
        duration: 0.45,
        ease: "power2.out",
      });
    },
    { scope: containerRef }
  );

  return (
    <div ref={containerRef} className="space-y-6">
      {legs.map((leg, legIdx) => {
        if (!leg) return null;
        return (
          <div
            key={leg.id || legIdx}
            className="timeline-station-card bg-card rounded-2xl border border-border/80 p-5 sm:p-6 space-y-6 shadow-xs"
          >
            {/* Leg Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-border/80 pb-4">
              <div className="flex items-center gap-3">
                <span className="text-xs font-black uppercase tracking-wider text-muted-foreground bg-muted px-2.5 py-1 rounded-md">
                  {legIdx === 0 ? "Outbound Journey" : "Return Journey"}
                </span>
                {isEcoFriendly && (
                  <Badge variant="eco" className="gap-1 py-0.5 px-2 font-bold text-xs">
                    <ShieldCheck className="size-3.5" />
                    {co2SavingsPct ? `${co2SavingsPct}% Less CO₂` : "Greener Choice"}
                  </Badge>
                )}
              </div>
              <span className="text-xs font-mono font-bold text-muted-foreground flex items-center gap-1.5 self-start sm:self-auto">
                <Clock className="size-3.5 text-primary" />
                Total Travel Time: {formatFlightDuration(leg.durationMinutes || 0)}
              </span>
            </div>

            {/* Segments Stream */}
            <div className="space-y-6">
              {leg.segments?.map((seg: any, segIdx: number) => {
                if (!seg) return null;

                const depDateObj = seg.departureTime ? new Date(seg.departureTime) : null;
                const arrDateObj = seg.arrivalTime ? new Date(seg.arrivalTime) : null;

                const depTime = depDateObj
                  ? depDateObj.toLocaleTimeString([], {
                      hour: "2-digit",
                      minute: "2-digit",
                      hour12: false,
                    })
                  : "--:--";

                const arrTime = arrDateObj
                  ? arrDateObj.toLocaleTimeString([], {
                      hour: "2-digit",
                      minute: "2-digit",
                      hour12: false,
                    })
                  : "--:--";

                const depDateStr = depDateObj
                  ? depDateObj.toLocaleDateString([], {
                      weekday: "short",
                      month: "short",
                      day: "numeric",
                    })
                  : "";

                const arrDateStr = arrDateObj
                  ? arrDateObj.toLocaleDateString([], {
                      weekday: "short",
                      month: "short",
                      day: "numeric",
                    })
                  : "";

                const layoverDuration =
                  segIdx > 0 && leg.layoverDurations && leg.layoverDurations[segIdx - 1]
                    ? leg.layoverDurations[segIdx - 1]
                    : 0;

                const isTightLayover = layoverDuration > 0 && layoverDuration < 50;
                const isOvernightLayover = layoverDuration >= 360;

                return (
                  <div key={seg.id || segIdx} className="space-y-5">
                    {/* Layover / Connection Card */}
                    {layoverDuration > 0 && (
                      <div
                        className={`rounded-xl p-3.5 border text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 ${
                          isTightLayover
                            ? "bg-deal/10 border-deal/30 text-deal font-semibold"
                            : isOvernightLayover
                            ? "bg-brand-navy/5 dark:bg-muted/40 border-border text-foreground font-medium"
                            : "bg-muted/40 border-border/70 text-foreground font-medium"
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          {isTightLayover ? (
                            <AlertTriangle className="size-4 text-deal shrink-0" />
                          ) : isOvernightLayover ? (
                            <Moon className="size-4 text-primary shrink-0" />
                          ) : (
                            <Clock className="size-4 text-muted-foreground shrink-0" />
                          )}
                          <div>
                            <span className="font-bold">
                              {isTightLayover ? "Tight Connection in " : isOvernightLayover ? "Overnight Layover in " : "Connection in "}
                              {seg.origin?.cityName || "Transit Airport"} ({seg.origin?.iata})
                            </span>
                            {isTightLayover && (
                              <p className="text-[11px] text-deal/90 mt-0.5">
                                Expedited transfer recommended. Check gate arrival screens immediately.
                              </p>
                            )}
                          </div>
                        </div>
                        <span className="font-mono font-bold text-xs px-2.5 py-1 rounded bg-background/80 self-start sm:self-auto shrink-0 border border-border/50">
                          {formatFlightDuration(layoverDuration)} layover
                        </span>
                      </div>
                    )}

                    {/* Flight Hop Station Layout */}
                    <div className="relative pl-6 sm:pl-8 space-y-6">
                      {/* Vertical Connecting Line */}
                      <div className="absolute left-2.5 sm:left-3 top-3 bottom-3 w-0.5 bg-border/80 -translate-x-1/2" />

                      {/* Station 1: Departure Node */}
                      <div className="relative flex items-start gap-3">
                        <div className="absolute -left-6 sm:-left-8 top-1.5 size-4 rounded-full bg-background border-2 border-primary flex items-center justify-center -translate-x-1/2 shadow-xs">
                          <div className="size-1.5 rounded-full bg-primary" />
                        </div>
                        <div className="flex-1 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="font-mono text-xl sm:text-2xl font-black text-foreground tabular-nums">
                                {depTime}
                              </span>
                              <Badge variant="outline" className="font-mono font-bold text-xs px-2 bg-muted/40">
                                {seg.origin?.iata}
                              </Badge>
                              {seg.originTerminal && (
                                <span className="text-xs font-semibold text-muted-foreground">
                                  Terminal {seg.originTerminal}
                                </span>
                              )}
                            </div>
                            <p className="text-sm font-bold text-foreground mt-0.5">
                              {seg.origin?.name}
                            </p>
                            <p className="text-xs text-muted-foreground">
                              {seg.origin?.cityName}, {depDateStr}
                            </p>
                          </div>
                        </div>
                      </div>

                      {/* In-Flight Segment Details Banner */}
                      <div className="my-3 p-4 rounded-xl border border-border/70 bg-muted/20 space-y-3">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex items-center gap-2.5">
                            <div className="size-7 rounded-lg bg-primary/10 text-primary flex items-center justify-center font-bold text-xs">
                              <Plane className="size-3.5" />
                            </div>
                            <div>
                              <span className="font-heading font-bold text-sm text-foreground">
                                {seg.marketingCarrier?.name || "Airline Carrier"}
                              </span>
                              <span className="text-xs font-mono font-bold text-muted-foreground ml-2">
                                {seg.marketingFlightNumber}
                              </span>
                            </div>
                          </div>

                          <span className="text-xs font-mono font-bold text-muted-foreground flex items-center gap-1 bg-background px-2.5 py-1 rounded-md border border-border/50">
                            <Clock className="size-3 text-primary" />
                            Flight Duration: {formatFlightDuration(seg.durationMinutes || 0)}
                          </span>
                        </div>

                        {/* Amenities & Aircraft Specs Matrix */}
                        <div className="flex flex-wrap items-center gap-2 pt-1 border-t border-border/40 text-[11px] text-muted-foreground">
                          {seg.aircraftType ? (
                            <span className="font-medium bg-background px-2 py-0.5 rounded border border-border/50">
                              ✈️ {seg.aircraftType}
                            </span>
                          ) : (
                            <span className="font-medium bg-background px-2 py-0.5 rounded border border-border/50">
                              ✈️ Boeing 787 / Airbus A350
                            </span>
                          )}

                          <span className="bg-background px-2 py-0.5 rounded border border-border/50">
                            Cabin: {seg.cabinClass ? seg.cabinClass.replace("_", " ") : "Economy"}
                          </span>

                          <span className="inline-flex items-center gap-1 bg-background px-2 py-0.5 rounded border border-border/50">
                            <Wifi className="size-3 text-primary" /> Wi-Fi Available
                          </span>

                          <span className="inline-flex items-center gap-1 bg-background px-2 py-0.5 rounded border border-border/50">
                            <Zap className="size-3 text-eco-green" /> In-seat USB & Power
                          </span>

                          <span className="inline-flex items-center gap-1 bg-background px-2 py-0.5 rounded border border-border/50">
                            <Maximize2 className="size-3 text-muted-foreground" /> 31&quot; Seat Pitch
                          </span>

                          <span className="inline-flex items-center gap-1 bg-background px-2 py-0.5 rounded border border-border/50">
                            <Utensils className="size-3 text-muted-foreground" /> Meal Service
                          </span>
                        </div>
                      </div>

                      {/* Station 2: Arrival Node */}
                      <div className="relative flex items-start gap-3">
                        <div className="absolute -left-6 sm:-left-8 top-1.5 size-4 rounded-full bg-foreground border-2 border-background flex items-center justify-center -translate-x-1/2 shadow-xs">
                          <MapPin className="size-2.5 text-background" />
                        </div>
                        <div className="flex-1 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="font-mono text-xl sm:text-2xl font-black text-foreground tabular-nums">
                                {arrTime}
                              </span>
                              <Badge variant="outline" className="font-mono font-bold text-xs px-2 bg-muted/40">
                                {seg.destination?.iata}
                              </Badge>
                              {seg.destinationTerminal && (
                                <span className="text-xs font-semibold text-muted-foreground">
                                  Terminal {seg.destinationTerminal}
                                </span>
                              )}
                            </div>
                            <p className="text-sm font-bold text-foreground mt-0.5">
                              {seg.destination?.name}
                            </p>
                            <p className="text-xs text-muted-foreground">
                              {seg.destination?.cityName}, {arrDateStr}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
}

