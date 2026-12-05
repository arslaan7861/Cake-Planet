"use client";

import * as React from "react";
import { Users, Plus, Minus } from "lucide-react";
import { CabinClass } from "@/types/flight";
import { Button } from "@/components/ui/button";

interface PassengerCabinPopoverProps {
  adults: number;
  childrenCount: number;
  infants: number;
  cabinClass: CabinClass;
  onPassengersChange: (counts: { adults: number; children: number; infants: number }) => void;
  onCabinClassChange: (cabin: CabinClass) => void;
}

export function PassengerCabinPopover({
  adults,
  childrenCount,
  infants,
  cabinClass,
  onPassengersChange,
  onCabinClassChange,
}: PassengerCabinPopoverProps) {
  const [isOpen, setIsOpen] = React.useState(false);
  const containerRef = React.useRef<HTMLDivElement>(null);

  const totalPassengers = adults + childrenCount + infants;

  const cabinLabels: Record<CabinClass, string> = {
    economy: "Economy",
    premium_economy: "Premium Economy",
    business: "Business Class",
    first: "First Class",
  };

  React.useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const updateAdults = (delta: number) => {
    const next = Math.min(9, Math.max(1, adults + delta));
    onPassengersChange({ adults: next, children: childrenCount, infants });
  };

  const updateChildren = (delta: number) => {
    const next = Math.min(8, Math.max(0, childrenCount + delta));
    onPassengersChange({ adults, children: next, infants });
  };

  const updateInfants = (delta: number) => {
    const next = Math.min(8, Math.max(0, infants + delta));
    onPassengersChange({ adults, children: childrenCount, infants: next });
  };

  return (
    <div ref={containerRef} className="relative w-full md:w-auto">
      {/* Trigger Button */}
      <div
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-3 px-3.5 py-2.5 rounded-xl border border-border/80 bg-card shadow-sm hover:bg-muted/40 transition-colors cursor-pointer"
      >
        <Users className="size-5 text-muted-foreground shrink-0" />
        <div className="flex flex-col min-w-0">
          <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">Travelers & Cabin</span>
          <span className="text-sm font-semibold text-foreground truncate">
            {totalPassengers} {totalPassengers === 1 ? "Traveler" : "Travelers"}, {cabinLabels[cabinClass]}
          </span>
        </div>
      </div>

      {/* Popover Content */}
      {isOpen && (
        <div className="absolute top-full left-0 md:right-0 md:left-auto mt-2 w-80 bg-popover text-popover-foreground border border-border rounded-xl shadow-xl z-50 p-4 space-y-4">
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Travelers</h4>

            {/* Adults Stepper */}
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold text-foreground">Adults</p>
                <p className="text-xs text-muted-foreground">Age 12+</p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={adults <= 1}
                  onClick={() => updateAdults(-1)}
                  className="size-8 rounded-full border border-border flex items-center justify-center text-foreground hover:bg-muted disabled:opacity-30 cursor-pointer"
                >
                  <Minus className="size-3.5" />
                </button>
                <span className="w-5 text-center text-sm font-bold font-mono">{adults}</span>
                <button
                  type="button"
                  disabled={adults >= 9}
                  onClick={() => updateAdults(1)}
                  className="size-8 rounded-full border border-border flex items-center justify-center text-foreground hover:bg-muted disabled:opacity-30 cursor-pointer"
                >
                  <Plus className="size-3.5" />
                </button>
              </div>
            </div>

            {/* Children Stepper */}
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold text-foreground">Children</p>
                <p className="text-xs text-muted-foreground">Age 2-11</p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={childrenCount <= 0}
                  onClick={() => updateChildren(-1)}
                  className="size-8 rounded-full border border-border flex items-center justify-center text-foreground hover:bg-muted disabled:opacity-30 cursor-pointer"
                >
                  <Minus className="size-3.5" />
                </button>
                <span className="w-5 text-center text-sm font-bold font-mono">{childrenCount}</span>
                <button
                  type="button"
                  disabled={childrenCount >= 8}
                  onClick={() => updateChildren(1)}
                  className="size-8 rounded-full border border-border flex items-center justify-center text-foreground hover:bg-muted disabled:opacity-30 cursor-pointer"
                >
                  <Plus className="size-3.5" />
                </button>
              </div>
            </div>

            {/* Infants Stepper */}
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold text-foreground">Infants</p>
                <p className="text-xs text-muted-foreground">Under 2 (on lap)</p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={infants <= 0}
                  onClick={() => updateInfants(-1)}
                  className="size-8 rounded-full border border-border flex items-center justify-center text-foreground hover:bg-muted disabled:opacity-30 cursor-pointer"
                >
                  <Minus className="size-3.5" />
                </button>
                <span className="w-5 text-center text-sm font-bold font-mono">{infants}</span>
                <button
                  type="button"
                  disabled={infants >= 8}
                  onClick={() => updateInfants(1)}
                  className="size-8 rounded-full border border-border flex items-center justify-center text-foreground hover:bg-muted disabled:opacity-30 cursor-pointer"
                >
                  <Plus className="size-3.5" />
                </button>
              </div>
            </div>
          </div>

          <div className="border-t border-border pt-3 space-y-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Cabin Class</h4>
            <div className="grid grid-cols-2 gap-1.5">
              {(Object.keys(cabinLabels) as CabinClass[]).map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => onCabinClassChange(c)}
                  className={`text-xs px-2.5 py-2 rounded-lg text-left font-medium transition-all cursor-pointer ${
                    cabinClass === c
                      ? "bg-primary text-primary-foreground font-bold shadow-xs"
                      : "bg-muted/60 text-muted-foreground hover:bg-muted hover:text-foreground"
                  }`}
                >
                  {cabinLabels[c]}
                </button>
              ))}
            </div>
          </div>

          <Button
            type="button"
            size="sm"
            className="w-full mt-2 font-bold"
            onClick={() => setIsOpen(false)}
          >
            Apply
          </Button>
        </div>
      )}
    </div>
  );
}
