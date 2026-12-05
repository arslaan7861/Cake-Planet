"use client";

import * as React from "react";
import { FilterFacets, Carrier } from "@/types/flight";
import { Checkbox } from "@/components/ui/checkbox";
import { Slider } from "@/components/ui/slider";
import { Button } from "@/components/ui/button";
import { RotateCcw, SlidersHorizontal, Plane } from "lucide-react";
import { formatPrice } from "@/lib/currency";

export interface FlightFilterState {
  stops: "direct" | "1_stop" | "2_plus" | undefined;
  maxPrice: number | undefined;
  selectedCarriers: string[];
}

interface FlightFilterSidebarProps {
  facets?: FilterFacets;
  carriersMap?: Record<string, Carrier>;
  filters: FlightFilterState;
  onFilterChange: (filters: FlightFilterState) => void;
  onReset: () => void;
  className?: string;
}

export function FlightFilterSidebar({
  facets,
  carriersMap = {},
  filters,
  onFilterChange,
  onReset,
  className = "",
}: FlightFilterSidebarProps) {
  const minPrice = facets?.minPrice ?? facets?.min_price ?? 0;
  const maxPrice = facets?.maxPrice ?? facets?.max_price ?? 1000;
  const currentMax = filters.maxPrice ?? maxPrice;

  const handleStopToggle = (stopType: "direct" | "1_stop" | "2_plus") => {
    const nextStop = filters.stops === stopType ? undefined : stopType;
    onFilterChange({ ...filters, stops: nextStop });
  };

  const handleCarrierToggle = (carrierId: string) => {
    const current = filters.selectedCarriers;
    const next = current.includes(carrierId)
      ? current.filter((id) => id !== carrierId)
      : [...current, carrierId];
    onFilterChange({ ...filters, selectedCarriers: next });
  };

  const handlePriceChange = (val: number | readonly number[]) => {
    if (Array.isArray(val)) {
      onFilterChange({ ...filters, maxPrice: val[0] });
    } else if (typeof val === "number") {
      onFilterChange({ ...filters, maxPrice: val });
    }
  };

  const stopsData = facets?.stops;
  const directFacet = stopsData?.direct;
  const oneStopFacet = stopsData?.["1_stop"] || stopsData?.oneStop;
  const twoPlusFacet = stopsData?.["2_plus"] || stopsData?.twoPlusStops;
  const carrierFacets = facets?.carriers;

  const hasActiveFilters =
    filters.stops !== undefined ||
    filters.maxPrice !== undefined ||
    filters.selectedCarriers.length > 0;

  return (
    <aside
      className={`bg-card rounded-2xl border border-border/80 shadow-xs p-5 space-y-6 w-full ${className}`}
    >
      {/* Header */}
      <div className="flex items-center justify-between border-b border-border/70 pb-3.5">
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="size-4 text-primary" />
          <h3 className="font-heading font-extrabold text-sm sm:text-base text-foreground">
            Filter Flights
          </h3>
        </div>
        {hasActiveFilters && (
          <Button
            variant="ghost"
            size="xs"
            onClick={onReset}
            className="text-xs font-bold text-muted-foreground hover:text-primary gap-1 px-2.5 rounded-full cursor-pointer"
          >
            <RotateCcw className="size-3" />
            Reset
          </Button>
        )}
      </div>

      {/* Stops Filter */}
      <div className="space-y-3">
        <h4 className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
          Flight Stops
        </h4>
        <div className="space-y-2">
          {/* Direct */}
          <label className="flex items-center justify-between p-2 rounded-xl hover:bg-muted/50 transition-colors cursor-pointer select-none group min-h-[40px]">
            <div className="flex items-center gap-2.5">
              <Checkbox
                checked={filters.stops === "direct"}
                onCheckedChange={() => handleStopToggle("direct")}
              />
              <span className="group-hover:text-primary font-semibold text-sm text-foreground">
                Direct flights only
              </span>
            </div>
            {directFacet && directFacet.count > 0 && (
              <span className="text-xs font-mono font-bold text-muted-foreground tabular-nums">
                from {formatPrice(directFacet.minPrice ?? directFacet.min_price ?? 0)}
              </span>
            )}
          </label>

          {/* 1 Stop */}
          <label className="flex items-center justify-between p-2 rounded-xl hover:bg-muted/50 transition-colors cursor-pointer select-none group min-h-[40px]">
            <div className="flex items-center gap-2.5">
              <Checkbox
                checked={filters.stops === "1_stop"}
                onCheckedChange={() => handleStopToggle("1_stop")}
              />
              <span className="group-hover:text-primary font-semibold text-sm text-foreground">
                1 Stop maximum
              </span>
            </div>
            {oneStopFacet && oneStopFacet.count > 0 && (
              <span className="text-xs font-mono font-bold text-muted-foreground tabular-nums">
                from {formatPrice(oneStopFacet.minPrice ?? oneStopFacet.min_price ?? 0)}
              </span>
            )}
          </label>

          {/* 2+ Stops */}
          <label className="flex items-center justify-between p-2 rounded-xl hover:bg-muted/50 transition-colors cursor-pointer select-none group min-h-[40px]">
            <div className="flex items-center gap-2.5">
              <Checkbox
                checked={filters.stops === "2_plus"}
                onCheckedChange={() => handleStopToggle("2_plus")}
              />
              <span className="group-hover:text-primary font-semibold text-sm text-foreground">
                2+ Stops
              </span>
            </div>
            {twoPlusFacet && twoPlusFacet.count > 0 && (
              <span className="text-xs font-mono font-bold text-muted-foreground tabular-nums">
                from {formatPrice(twoPlusFacet.minPrice ?? twoPlusFacet.min_price ?? 0)}
              </span>
            )}
          </label>
        </div>
      </div>

      {/* Price Slider */}
      <div className="space-y-3.5 border-t border-border/70 pt-4">
        <div className="flex items-center justify-between">
          <h4 className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
            Maximum Price
          </h4>
          <span className="text-base font-black text-primary font-mono tabular-nums">
            {formatPrice(currentMax)}
          </span>
        </div>
        <Slider
          min={minPrice}
          max={maxPrice || 1000}
          step={10}
          value={[currentMax]}
          onValueChange={handlePriceChange}
          className="py-2"
        />
        <div className="flex justify-between text-[11px] text-muted-foreground font-mono font-semibold">
          <span>{formatPrice(minPrice)}</span>
          <span>{formatPrice(maxPrice || 1000)}</span>
        </div>
      </div>

      {/* Airlines Filter */}
      {carrierFacets && Object.keys(carrierFacets).length > 0 && (
        <div className="space-y-3 border-t border-border/70 pt-4">
          <div className="flex items-center justify-between">
            <h4 className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
              Airlines
            </h4>
            <span className="text-[10px] font-mono text-muted-foreground">
              {Object.keys(carrierFacets).length} operating
            </span>
          </div>

          <div className="space-y-1.5 max-h-56 overflow-y-auto pr-1 scrollbar-thin">
            {Object.entries(carrierFacets).map(([carrierId, facet]) => {
              const carrier = carriersMap[carrierId];
              const isChecked = filters.selectedCarriers.includes(carrierId);

              return (
                <label
                  key={carrierId}
                  className="flex items-center justify-between p-2 rounded-xl hover:bg-muted/50 transition-colors cursor-pointer select-none group min-h-[40px]"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <Checkbox
                      checked={isChecked}
                      onCheckedChange={() => handleCarrierToggle(carrierId)}
                    />
                    <div className="size-6 rounded-md bg-muted flex items-center justify-center font-mono font-bold text-[10px] text-muted-foreground shrink-0 border border-border/60">
                      {carrier?.iata || carrierId.slice(0, 2).toUpperCase()}
                    </div>
                    <span className="truncate group-hover:text-primary font-semibold text-xs sm:text-sm text-foreground">
                      {carrier?.name || carrierId}
                    </span>
                  </div>
                  <span className="text-xs font-mono font-bold text-muted-foreground tabular-nums shrink-0 pl-2">
                    {formatPrice(facet.minPrice ?? facet.min_price ?? 0)}
                  </span>
                </label>
              );
            })}
          </div>
        </div>
      )}
    </aside>
  );
}
