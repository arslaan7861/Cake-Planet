import React from "react";
import { Briefcase, Luggage, Backpack, Check, Info, AlertTriangle } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface BaggageAllowanceCardProps {
  allowance?: {
    cabinBagIncluded?: boolean;
    checkedBagIncluded?: boolean;
    maxWeightKg?: number;
  };
}

export function BaggageAllowanceCard({ allowance }: BaggageAllowanceCardProps) {
  const cabinIncluded = allowance?.cabinBagIncluded ?? true;
  const checkedIncluded = allowance?.checkedBagIncluded ?? false;
  const maxWeightKg = allowance?.maxWeightKg ?? (checkedIncluded ? 23 : undefined);

  return (
    <div className="bg-card rounded-2xl border border-border/80 p-5 sm:p-6 space-y-4 shadow-xs">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-border/80 pb-3.5">
        <div>
          <h3 className="font-heading font-extrabold text-lg text-foreground flex items-center gap-2">
            <Luggage className="size-5 text-primary" />
            Baggage Allowance & Cabin Guidelines
          </h3>
          <p className="text-xs text-muted-foreground mt-0.5">
            Verified airline allowance per adult passenger for this itinerary.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="outline" className="text-[11px] font-mono font-bold bg-muted/50">
            Standard Fare Rules
          </Badge>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
        {/* 1. Personal Item */}
        <div className="flex flex-col justify-between p-4 rounded-xl border border-border/70 bg-background/60 space-y-3">
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <div className="size-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
                <Backpack className="size-4" />
              </div>
              <span className="text-[11px] font-bold text-eco-green flex items-center gap-1 bg-eco-green/10 px-2 py-0.5 rounded-full">
                <Check className="size-3" /> Free Included
              </span>
            </div>
            <div>
              <p className="font-heading font-bold text-sm text-foreground">Personal Item</p>
              <p className="text-xs text-muted-foreground">Fits under seat in front of you</p>
            </div>
          </div>
          <div className="pt-2 border-t border-border/50 text-[11px] font-mono text-muted-foreground space-y-0.5">
            <p>Max: 40 × 30 × 15 cm</p>
            <p className="text-muted-foreground/70">Laptop bag, purse, or backpack</p>
          </div>
        </div>

        {/* 2. Cabin Carry-On */}
        <div className={`flex flex-col justify-between p-4 rounded-xl border ${cabinIncluded ? "border-border/70 bg-background/60" : "border-deal/30 bg-deal/5"} space-y-3`}>
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <div className="size-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
                <Briefcase className="size-4" />
              </div>
              {cabinIncluded ? (
                <span className="text-[11px] font-bold text-eco-green flex items-center gap-1 bg-eco-green/10 px-2 py-0.5 rounded-full">
                  <Check className="size-3" /> Included (1x)
                </span>
              ) : (
                <span className="text-[11px] font-bold text-deal flex items-center gap-1 bg-deal/10 px-2 py-0.5 rounded-full">
                  <AlertTriangle className="size-3" /> Add-on Needed
                </span>
              )}
            </div>
            <div>
              <p className="font-heading font-bold text-sm text-foreground">Overhead Cabin Bag</p>
              <p className="text-xs text-muted-foreground">Fits in overhead compartment</p>
            </div>
          </div>
          <div className="pt-2 border-t border-border/50 text-[11px] font-mono text-muted-foreground space-y-0.5">
            <p>Max: 55 × 40 × 20 cm • 8-10 kg</p>
            <p className="text-muted-foreground/70">Standard rollaboard trolley</p>
          </div>
        </div>

        {/* 3. Checked Baggage */}
        <div className={`flex flex-col justify-between p-4 rounded-xl border ${checkedIncluded ? "border-eco-green/40 bg-eco-green/5" : "border-border/70 bg-background/60"} space-y-3`}>
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <div className="size-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
                <Luggage className="size-4" />
              </div>
              {checkedIncluded ? (
                <span className="text-[11px] font-bold text-eco-green flex items-center gap-1 bg-eco-green/10 px-2 py-0.5 rounded-full">
                  <Check className="size-3" /> Included ({maxWeightKg}kg)
                </span>
              ) : (
                <span className="text-[11px] font-bold text-muted-foreground flex items-center gap-1 bg-muted px-2 py-0.5 rounded-full">
                  <Info className="size-3" /> Optional Add-on
                </span>
              )}
            </div>
            <div>
              <p className="font-heading font-bold text-sm text-foreground">Checked Baggage</p>
              <p className="text-xs text-muted-foreground">Handled at airport check-in counter</p>
            </div>
          </div>
          <div className="pt-2 border-t border-border/50 text-[11px] font-mono text-muted-foreground space-y-0.5">
            <p>{checkedIncluded ? `1 piece up to ${maxWeightKg}kg` : "Add 23kg bag at checkout"}</p>
            <p className="text-muted-foreground/70">Max 158 cm (L + W + H)</p>
          </div>
        </div>
      </div>
    </div>
  );
}
