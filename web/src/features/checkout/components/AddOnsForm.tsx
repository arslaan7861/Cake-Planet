"use client";

import * as React from "react";
import { useCheckout } from "../context/CheckoutContext";
import { checkoutApi } from "../api.checkout";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import { PassengersUpdateRequest } from "../types.checkout";
import {
  Luggage,
  Armchair,
  Leaf,
  ShieldCheck,
  Info,
  CheckCircle2,
  Sparkles,
  ArrowRight,
  ArrowLeft,
  Loader2,
} from "lucide-react";
import { cn } from "cn";
import { formatPrice } from "@/lib/currency";

const SEAT_TIERS = [
  { id: "No Preference", label: "Standard (Random)", fee: 0, desc: "Auto-assigned free at check-in" },
  { id: "Aisle", label: "Aisle Seat", fee: 15, desc: "Direct walkway access" },
  { id: "Window", label: "Window Seat", fee: 15, desc: "Scenic views & headrest" },
  { id: "Extra Legroom", label: "Extra Legroom", fee: 32, desc: "+12cm stretch space in exit rows" },
];

export function AddOnsForm() {
  const {
    booking,
    setBooking,
    goToNextStep,
    goToPreviousStep,
    isProcessing,
    setIsProcessing,
    carbonOffsetEnabled,
    setCarbonOffsetEnabled,
  } = useCheckout();

  const [passengers, setPassengers] = React.useState(booking?.passengers || []);

  const handleBagsChange = (
    index: number,
    type: "checkedBags" | "carryOnBags",
    value: number
  ) => {
    const updated = [...passengers];
    if (!updated[index].addOns) {
      updated[index].addOns = { checkedBags: 0, carryOnBags: 0 };
    }
    updated[index].addOns![type] = Math.max(0, value);
    setPassengers(updated);
  };

  const handleSeatChange = (index: number, seat: string) => {
    const updated = [...passengers];
    if (!updated[index].addOns) {
      updated[index].addOns = { checkedBags: 0, carryOnBags: 0 };
    }
    updated[index].addOns!.seatPreference = seat;
    setPassengers(updated);
  };

  const handleContinue = async () => {
    if (!booking) return;
    try {
      setIsProcessing(true);
      const payload: PassengersUpdateRequest = {
        contactEmail: booking.contactEmail!,
        contactPhone: booking.contactPhone,
        passengers: passengers.map((p) => ({
          ...p,
          addOns: {
            ...p.addOns,
            checkedBags: p.addOns?.checkedBags || 0,
            carryOnBags: p.addOns?.carryOnBags || 0,
            seatPreference: p.addOns?.seatPreference || "No Preference",
            carbonOffset: carbonOffsetEnabled,
          },
        })),
      };
      const updated = await checkoutApi.updatePassengers(booking.id, payload);
      setBooking(updated);
      toast.success("Baggage and seat preferences confirmed!");
      goToNextStep();
    } catch (err: any) {
      toast.error("Failed to save trip add-ons", { description: err.message });
    } finally {
      setIsProcessing(false);
    }
  };

  const passengerCount = passengers.length;
  const carbonOffsetCost = 4.5 * passengerCount;

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-card rounded-2xl border border-border/80 p-5 sm:p-6 space-y-1 shadow-xs">
        <h2 className="font-heading font-extrabold text-xl sm:text-2xl text-foreground">
          Customize Luggage & Seating
        </h2>
        <p className="text-xs sm:text-sm text-muted-foreground">
          Pre-book bags and preferred seats at guaranteed airline rates (up to
          40% cheaper than airport counters).
        </p>
      </div>

      {/* Passenger Customization Cards */}
      <div className="space-y-5">
        {passengers.map((p, index) => {
          const seatPref = p.addOns?.seatPreference || "No Preference";
          const checkedBags = p.addOns?.checkedBags || 0;
          const carryOnBags = p.addOns?.carryOnBags || 0;

          return (
            <div
              key={p.id || index}
              className="bg-card rounded-2xl border border-border/80 p-5 sm:p-6 space-y-6 shadow-xs"
            >
              <div className="flex items-center justify-between border-b border-border/80 pb-3.5">
                <div className="flex items-center gap-2.5">
                  <div className="size-8 rounded-xl bg-primary/10 text-primary flex items-center justify-center font-heading font-bold text-xs">
                    P{index + 1}
                  </div>
                  <div>
                    <h3 className="font-heading font-bold text-base text-foreground">
                      {p.firstName} {p.lastName}
                    </h3>
                    <p className="text-[11px] text-muted-foreground uppercase font-mono">
                      {p.type} Passenger
                    </p>
                  </div>
                </div>

                <Badge variant="outline" className="text-xs font-semibold">
                  Standard Fare Inclusions
                </Badge>
              </div>

              {/* Luggage Grid */}
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <Luggage className="size-4 text-primary" />
                  <h4 className="font-heading font-bold text-xs uppercase tracking-wider text-muted-foreground">
                    Baggage Selection
                  </h4>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  {/* Under-Seat Personal Item (Free) */}
                  <div className="p-4 rounded-xl border border-border/80 bg-muted/30 space-y-2 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="font-heading font-bold text-sm text-foreground">
                          Under-Seat Bag
                        </span>
                        <Badge variant="eco" className="text-[10px] font-bold">
                          Included Free
                        </Badge>
                      </div>
                      <p className="text-xs text-muted-foreground mt-1">
                        Laptop bag or backpack (max 40×30×15 cm). Fits under seat.
                      </p>
                    </div>
                    <div className="pt-2 border-t border-border/60 text-xs font-mono font-bold text-eco-green flex items-center gap-1">
                      <CheckCircle2 className="size-3.5" /> 1 Included
                    </div>
                  </div>

                  {/* Cabin Overhead Bag */}
                  <div className="p-4 rounded-xl border border-border/80 bg-background space-y-2 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="font-heading font-bold text-sm text-foreground">
                          Overhead Cabin Bag
                        </span>
                        <span className="font-mono font-black text-xs text-primary">
                          +{formatPrice(20, booking?.price?.currency)}
                        </span>
                      </div>
                      <p className="text-xs text-muted-foreground mt-1">
                        Up to 10kg (55×40×20 cm). Fits in overhead lockers.
                      </p>
                    </div>

                    <div className="flex items-center justify-between pt-2 border-t border-border/60">
                      <span className="text-xs font-semibold text-muted-foreground">
                        Quantity:
                      </span>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() =>
                            handleBagsChange(index, "carryOnBags", carryOnBags - 1)
                          }
                          className="size-7 rounded-lg border border-border bg-muted hover:bg-muted/80 text-foreground flex items-center justify-center font-bold text-sm cursor-pointer"
                        >
                          -
                        </button>
                        <span className="w-5 text-center font-mono font-black text-sm text-foreground">
                          {carryOnBags}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            handleBagsChange(index, "carryOnBags", carryOnBags + 1)
                          }
                          className="size-7 rounded-lg border border-border bg-primary text-primary-foreground flex items-center justify-center font-bold text-sm cursor-pointer"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Checked Luggage */}
                  <div className="p-4 rounded-xl border border-border/80 bg-background space-y-2 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="font-heading font-bold text-sm text-foreground">
                          Checked Luggage
                        </span>
                        <span className="font-mono font-black text-xs text-primary">
                          +{formatPrice(35, booking?.price?.currency)}
                        </span>
                      </div>
                      <p className="text-xs text-muted-foreground mt-1">
                        Up to 23kg / 50lbs (158 cm max linear dimensions).
                      </p>
                    </div>

                    <div className="flex items-center justify-between pt-2 border-t border-border/60">
                      <span className="text-xs font-semibold text-muted-foreground">
                        Quantity:
                      </span>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() =>
                            handleBagsChange(index, "checkedBags", checkedBags - 1)
                          }
                          className="size-7 rounded-lg border border-border bg-muted hover:bg-muted/80 text-foreground flex items-center justify-center font-bold text-sm cursor-pointer"
                        >
                          -
                        </button>
                        <span className="w-5 text-center font-mono font-black text-sm text-foreground">
                          {checkedBags}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            handleBagsChange(index, "checkedBags", checkedBags + 1)
                          }
                          className="size-7 rounded-lg border border-border bg-primary text-primary-foreground flex items-center justify-center font-bold text-sm cursor-pointer"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Seating Tier Picker */}
              <div className="space-y-3 pt-2 border-t border-border/60">
                <div className="flex items-center gap-2">
                  <Armchair className="size-4 text-primary" />
                  <h4 className="font-heading font-bold text-xs uppercase tracking-wider text-muted-foreground">
                    Seat Preference Tier
                  </h4>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {SEAT_TIERS.map((tier) => {
                    const isSelected = seatPref === tier.id;

                    return (
                      <button
                        key={tier.id}
                        type="button"
                        onClick={() => handleSeatChange(index, tier.id)}
                        className={cn(
                          "p-3 rounded-xl border text-left flex flex-col justify-between gap-2 transition-all cursor-pointer",
                          isSelected
                            ? "border-primary bg-primary/5 ring-2 ring-primary/20 shadow-xs"
                            : "border-border/80 bg-background hover:bg-muted/40"
                        )}
                      >
                        <div className="space-y-1">
                          <span className="font-heading font-bold text-xs text-foreground block">
                            {tier.label}
                          </span>
                          <p className="text-[10px] text-muted-foreground line-clamp-2">
                            {tier.desc}
                          </p>
                        </div>

                        <span
                          className={cn(
                            "text-xs font-mono font-bold block pt-1 border-t border-border/50",
                            tier.fee === 0 ? "text-eco-green" : "text-primary"
                          )}
                        >
                          {tier.fee === 0 ? "Free" : `+${formatPrice(tier.fee, booking?.price?.currency)}`}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Sustainable Aviation Fuel Carbon Offset Card */}
      <div className="bg-gradient-to-r from-eco-green/10 via-primary/5 to-transparent rounded-2xl border border-eco-green/30 p-5 sm:p-6 space-y-4 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <div className="size-10 rounded-2xl bg-eco-green/20 text-eco-green flex items-center justify-center shrink-0 mt-0.5">
              <Leaf className="size-5" />
            </div>
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <h3 className="font-heading font-extrabold text-base text-foreground">
                  Gold Standard SAF Carbon Offset
                </h3>
                <Badge variant="eco" className="text-[10px] font-bold">
                  Verified Eco
                </Badge>
              </div>
              <p className="text-xs text-muted-foreground max-w-xl">
                Neutralize ~142kg CO₂ emissions per passenger through certified
                Sustainable Aviation Fuel (SAF) investments and certified global
                reforestation initiatives.
              </p>
            </div>
          </div>

          <label className="flex items-center gap-3 p-3 rounded-xl bg-card border border-border/80 cursor-pointer self-start shrink-0 select-none hover:border-primary/50 transition-colors">
            <input
              type="checkbox"
              checked={carbonOffsetEnabled}
              onChange={(e) => setCarbonOffsetEnabled(e.target.checked)}
              className="size-4 rounded-md border-border text-eco-green focus:ring-eco-green accent-eco-green cursor-pointer"
            />
            <div className="text-right">
              <span className="text-xs font-bold text-foreground block">
                +{formatPrice(carbonOffsetCost, booking?.price?.currency)}
              </span>
              <span className="text-[10px] text-muted-foreground">
                Total for {passengerCount} {passengerCount === 1 ? "seat" : "seats"}
              </span>
            </div>
          </label>
        </div>
      </div>

      {/* Navigation Buttons */}
      <div className="flex items-center justify-between pt-2">
        <Button
          type="button"
          variant="outline"
          onClick={goToPreviousStep}
          disabled={isProcessing}
          className="rounded-xl min-h-[44px] font-bold gap-1.5"
        >
          <ArrowLeft className="size-4" />
          <span>Back to Travelers</span>
        </Button>

        <Button
          type="button"
          size="lg"
          onClick={handleContinue}
          disabled={isProcessing}
          className="font-bold px-8 rounded-xl shadow-xs min-h-[44px] gap-1.5"
        >
          {isProcessing ? (
            <>
              <Loader2 className="size-4 animate-spin" />
              <span>Saving Preferences...</span>
            </>
          ) : (
            <>
              <span>Continue to Payment</span>
              <ArrowRight className="size-4" />
            </>
          )}
        </Button>
      </div>
    </div>
  );
}
