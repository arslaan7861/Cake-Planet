"use client";

import * as React from "react";
import { useCheckout } from "../context/CheckoutContext";
import { ChevronUp, ChevronDown, Clock, ShieldCheck, Plane } from "lucide-react";
import { Button } from "@/components/ui/button";

export function MobileSummaryDrawer() {
  const {
    booking,
    formattedTimer,
    isTimerExpiring,
    carbonOffsetEnabled,
  } = useCheckout();

  const [isOpen, setIsOpen] = React.useState(false);

  if (!booking) return null;

  const passengers = booking.passengers || [];
  const passengerCount = passengers.length || 1;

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
    <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-card/95 backdrop-blur-xl border-t border-border/80 shadow-2xl">
      {/* Expandable Drawer Content */}
      {isOpen && (
        <div className="p-5 border-b border-border/80 space-y-4 max-h-[60vh] overflow-y-auto animate-in slide-in-from-bottom-2">
          <div className="flex items-center justify-between">
            <span className="font-heading font-bold text-sm text-foreground">
              Order Breakdown
            </span>
            <div className="flex items-center gap-1.5 text-xs font-mono font-bold text-primary">
              <Clock className="size-3.5" />
              <span>Fare locked: {formattedTimer}</span>
            </div>
          </div>

          <div className="space-y-2 text-xs">
            <div className="flex justify-between text-muted-foreground">
              <span>Base Airfare ({passengerCount}x)</span>
              <span className="font-mono">${basePrice.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-muted-foreground">
              <span>Taxes & Fees</span>
              <span className="font-mono">${taxesAndFees.toFixed(2)}</span>
            </div>
            {baggageTotal > 0 && (
              <div className="flex justify-between text-primary font-semibold">
                <span>Extra Baggage</span>
                <span className="font-mono">+${baggageTotal.toFixed(2)}</span>
              </div>
            )}
            {seatsTotal > 0 && (
              <div className="flex justify-between text-primary font-semibold">
                <span>Seat Selections</span>
                <span className="font-mono">+${seatsTotal.toFixed(2)}</span>
              </div>
            )}
            {carbonOffsetEnabled && (
              <div className="flex justify-between text-eco-green font-semibold">
                <span>SAF Carbon Offset</span>
                <span className="font-mono">+${carbonCost.toFixed(2)}</span>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Persistent Bottom Bar */}
      <div className="px-4 py-3 flex items-center justify-between">
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="flex items-center gap-2 text-left cursor-pointer select-none"
        >
          <div>
            <span className="text-[10px] uppercase font-bold text-muted-foreground block">
              Total Fare
            </span>
            <div className="flex items-baseline gap-1">
              <p className="font-heading font-black text-xl font-mono tabular-nums text-foreground">
                ${grandTotal.toFixed(2)}
              </p>
              <span className="text-[10px] font-mono text-muted-foreground uppercase font-bold">
                {booking.price.currency}
              </span>
            </div>
          </div>

          <div className="p-1 rounded-lg bg-muted text-muted-foreground">
            {isOpen ? (
              <ChevronDown className="size-4" />
            ) : (
              <ChevronUp className="size-4" />
            )}
          </div>
        </button>

        <div className="flex items-center gap-2">
          <span className="text-xs font-mono font-bold text-muted-foreground hidden sm:inline">
            Locked: {formattedTimer}
          </span>
          <Button
            size="sm"
            onClick={() => setIsOpen(!isOpen)}
            variant="outline"
            className="rounded-xl text-xs font-bold"
          >
            {isOpen ? "Hide Details" : "View Breakdown"}
          </Button>
        </div>
      </div>
    </div>
  );
}
