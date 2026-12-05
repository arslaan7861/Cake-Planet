"use client";

import React from "react";
import { useCheckout } from "../context/CheckoutContext";
import {
  Plane,
  Clock,
  ShieldCheck,
  Luggage,
  Leaf,
  Info,
  Calendar,
  Sparkles,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { cn } from "cn";
import { formatPrice } from "@/lib/currency";

export function OrderSummarySidebar() {
  const {
    booking,
    formattedTimer,
    isTimerExpiring,
    carbonOffsetEnabled,
  } = useCheckout();

  if (!booking) return null;

  const passengers = booking.passengers || [];
  const passengerCount = passengers.length || 1;

  // Compute live add-ons totals
  let baggageTotal = 0;
  let seatsTotal = 0;

  passengers.forEach((p) => {
    if (p.addOns?.checkedBags) baggageTotal += p.addOns.checkedBags * 35;
    if (p.addOns?.carryOnBags) baggageTotal += p.addOns.carryOnBags * 20;
    if (p.addOns?.seatPreference === "Aisle") seatsTotal += 15;
    if (p.addOns?.seatPreference === "Window") seatsTotal += 15;
    if (p.addOns?.seatPreference === "Extra Legroom") seatsTotal += 32;
  });

  const carbonCost = carbonOffsetEnabled ? passengerCount * 4.5 : 0;
  const basePrice = booking.price.base || 0;
  const taxesAndFees = booking.price.taxesAndFees || 0;
  const grandTotal =
    (booking.price.total || 0) + baggageTotal + seatsTotal + carbonCost;

  return (
    <aside className="bg-card rounded-2xl border border-border/80 shadow-xs sticky top-24 overflow-hidden space-y-5 p-5 sm:p-6">
      {/* Fare Lock Countdown Header */}
      <div
        className={cn(
          "flex items-center justify-between p-3 rounded-xl border transition-colors select-none",
          isTimerExpiring
            ? "bg-deal/10 border-deal/30 text-deal"
            : "bg-primary/5 border-primary/20 text-primary"
        )}
      >
        <div className="flex items-center gap-2">
          <Clock className="size-4 animate-pulse" />
          <span className="text-xs font-bold font-heading">
            Fare Price Locked
          </span>
        </div>
        <span className="text-sm font-mono font-black tabular-nums tracking-wider">
          {formattedTimer}
        </span>
      </div>

      {/* Flight Itinerary Overview */}
      <div className="space-y-3 border-b border-border/70 pb-4">
        <div className="flex items-center justify-between">
          <span className="text-[10px] uppercase font-bold text-muted-foreground tracking-wider">
            Flight Itinerary
          </span>
          <Badge variant="outline" className="text-[10px] font-mono">
            {booking.providerId}
          </Badge>
        </div>

        <div className="flex items-center gap-3">
          <div className="size-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
            <Plane className="size-5 rotate-45" />
          </div>
          <div className="min-w-0 flex-1">
            <h4 className="font-heading font-extrabold text-sm text-foreground truncate">
              Flight {booking.flightId}
            </h4>
            <p className="text-xs text-muted-foreground">
              {passengerCount} {passengerCount === 1 ? "Traveler" : "Travelers"}{" "}
              • Economy Standard
            </p>
          </div>
        </div>
      </div>

      {/* Passenger Summary */}
      {passengers.length > 0 && (
        <div className="space-y-2 border-b border-border/70 pb-4">
          <span className="text-[10px] uppercase font-bold text-muted-foreground tracking-wider block">
            Traveler Manifest
          </span>
          <div className="space-y-1 text-xs">
            {passengers.map((p, i) => (
              <div
                key={i}
                className="flex items-center justify-between text-muted-foreground"
              >
                <span className="font-medium text-foreground truncate max-w-[160px]">
                  {p.firstName ? `${p.firstName} ${p.lastName}` : `Passenger ${i + 1}`}
                </span>
                <span className="text-[11px] font-mono text-muted-foreground">
                  {p.addOns?.seatPreference || "Standard Seat"}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Itemized Price Breakdown */}
      <div className="space-y-2.5 text-xs">
        <span className="text-[10px] uppercase font-bold text-muted-foreground tracking-wider block">
          Price Breakdown (Guaranteed)
        </span>

        <div className="flex justify-between text-muted-foreground">
          <span>Base Airfare ({passengerCount}x)</span>
          <span className="font-mono font-medium text-foreground tabular-nums">
            {formatPrice(basePrice, booking.price.currency)}
          </span>
        </div>

        <div className="flex justify-between text-muted-foreground">
          <span>Taxes & Government Surcharges</span>
          <span className="font-mono font-medium text-foreground tabular-nums">
            {formatPrice(taxesAndFees, booking.price.currency)}
          </span>
        </div>

        {baggageTotal > 0 && (
          <div className="flex justify-between text-primary font-semibold">
            <span className="flex items-center gap-1">
              <Luggage className="size-3.5" /> Extra Baggage
            </span>
            <span className="font-mono tabular-nums">
              +{formatPrice(baggageTotal, booking.price.currency)}
            </span>
          </div>
        )}

        {seatsTotal > 0 && (
          <div className="flex justify-between text-primary font-semibold">
            <span>Seat Preferences</span>
            <span className="font-mono tabular-nums">
              +{formatPrice(seatsTotal, booking.price.currency)}
            </span>
          </div>
        )}

        {carbonOffsetEnabled && (
          <div className="flex justify-between text-eco-green font-semibold">
            <span className="flex items-center gap-1">
              <Leaf className="size-3.5" /> SAF Carbon Offset
            </span>
            <span className="font-mono tabular-nums">
              +{formatPrice(carbonCost, booking.price.currency)}
            </span>
          </div>
        )}

        {/* Grand Total */}
        <div className="pt-3 border-t border-border/80 flex items-baseline justify-between text-foreground">
          <div>
            <span className="font-heading font-extrabold text-sm block">
              Total Amount
            </span>
            <span className="text-[10px] text-muted-foreground font-medium">
              All taxes & fees included
            </span>
          </div>
          <div className="text-right">
            <p className="text-2xl sm:text-3xl font-black font-mono leading-none tabular-nums text-foreground">
              {formatPrice(grandTotal, booking.price.currency)}
            </p>
            <span className="text-[10px] font-mono text-muted-foreground uppercase font-bold">
              {booking.price.currency}
            </span>
          </div>
        </div>
      </div>

      {/* Trust Seal Reassurance */}
      <div className="pt-3 border-t border-border/60 text-[11px] text-muted-foreground space-y-1.5">
        <div className="flex items-center gap-1.5 text-eco-green font-semibold">
          <ShieldCheck className="size-3.5" />
          <span>Zero Booking Surcharges Guaranteed</span>
        </div>
        <p className="text-[10px] text-muted-foreground/80 leading-relaxed">
          Shifa Travels guarantees direct ticket issuance with {booking.providerId}.
        </p>
      </div>
    </aside>
  );
}
