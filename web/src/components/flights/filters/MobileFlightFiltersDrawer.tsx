"use client";

import * as React from "react";
import { FilterFacets, Carrier, SortCriterion } from "@/types/flight";
import { FlightFilterState, FlightFilterSidebar } from "./FlightFilterSidebar";
import { SlidersHorizontal, ArrowUpDown, X, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

interface MobileFlightFiltersDrawerProps {
  facets?: FilterFacets;
  carriersMap?: Record<string, Carrier>;
  filters: FlightFilterState;
  onFilterChange: (filters: FlightFilterState) => void;
  onReset: () => void;
  totalResults: number;
  currentSort: SortCriterion;
  onSortChange: (sort: SortCriterion) => void;
}

export function MobileFlightFiltersDrawer({
  facets,
  carriersMap,
  filters,
  onFilterChange,
  onReset,
  totalResults,
  currentSort,
  onSortChange,
}: MobileFlightFiltersDrawerProps) {
  const [isFilterOpen, setIsFilterOpen] = React.useState(false);
  const [isSortOpen, setIsSortOpen] = React.useState(false);

  const activeFilterCount =
    (filters.stops !== undefined ? 1 : 0) +
    (filters.maxPrice !== undefined ? 1 : 0) +
    filters.selectedCarriers.length;

  const sortOptions: { id: SortCriterion; label: string; sub: string }[] = [
    { id: "best", label: "Best (Recommended)", sub: "Optimal price & duration" },
    { id: "cheapest", label: "Cheapest", sub: "Lowest available fare" },
    { id: "fastest", label: "Fastest", sub: "Shortest total travel time" },
  ];

  return (
    <>
      {/* Floating Bottom Pill Bar for Mobile (< 1024px) */}
      <div className="fixed bottom-5 inset-x-4 z-40 lg:hidden flex items-center justify-center pointer-events-none">
        <div className="pointer-events-auto flex items-center gap-2 p-1.5 rounded-full bg-card/95 backdrop-blur-xl border border-border shadow-2xl">
          {/* Filters Trigger */}
          <button
            type="button"
            onClick={() => setIsFilterOpen(true)}
            className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-foreground text-background font-bold text-xs shadow-md transition-transform active:scale-95 cursor-pointer min-h-[44px]"
          >
            <SlidersHorizontal className="size-4" />
            <span>Filters</span>
            {activeFilterCount > 0 && (
              <span className="size-5 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-mono text-[10px] font-bold">
                {activeFilterCount}
              </span>
            )}
          </button>

          {/* Sort Trigger */}
          <button
            type="button"
            onClick={() => setIsSortOpen(true)}
            className="flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-muted hover:bg-muted/80 text-foreground font-semibold text-xs border border-border transition-colors cursor-pointer min-h-[44px]"
          >
            <ArrowUpDown className="size-3.5 text-primary" />
            <span className="capitalize">{currentSort}</span>
          </button>
        </div>
      </div>

      {/* Filter Bottom Sheet / Modal */}
      <Dialog open={isFilterOpen} onOpenChange={setIsFilterOpen}>
        <DialogContent className="max-w-lg max-h-[85vh] flex flex-col p-0 gap-0 rounded-3xl overflow-hidden">
          <DialogHeader className="p-4 sm:p-5 border-b border-border/70 flex flex-row items-center justify-between">
            <DialogTitle className="font-heading font-extrabold text-base flex items-center gap-2">
              <SlidersHorizontal className="size-4 text-primary" />
              <span>Filter Flight Results</span>
            </DialogTitle>
          </DialogHeader>

          {/* Scrollable Filter Facets */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-5">
            <FlightFilterSidebar
              facets={facets}
              carriersMap={carriersMap}
              filters={filters}
              onFilterChange={onFilterChange}
              onReset={onReset}
              className="border-0 shadow-none p-0"
            />
          </div>

          {/* Sticky Bottom Drawer CTA */}
          <div className="p-4 border-t border-border/70 bg-card flex items-center gap-3">
            <Button
              variant="outline"
              size="lg"
              onClick={() => {
                onReset();
              }}
              className="flex-1 font-bold rounded-xl min-h-[44px]"
            >
              Reset
            </Button>
            <Button
              size="lg"
              onClick={() => setIsFilterOpen(false)}
              className="flex-2 font-bold rounded-xl min-h-[44px] shadow-md"
            >
              Apply ({totalResults} flights)
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Sort Selection Modal */}
      <Dialog open={isSortOpen} onOpenChange={setIsSortOpen}>
        <DialogContent className="max-w-md p-5 rounded-3xl space-y-4">
          <DialogHeader>
            <DialogTitle className="font-heading font-extrabold text-base">
              Sort Flight Results
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-2">
            {sortOptions.map((opt) => {
              const isSelected = currentSort === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => {
                    onSortChange(opt.id);
                    setIsSortOpen(false);
                  }}
                  className={`w-full text-left p-3.5 rounded-2xl border transition-all flex items-center justify-between cursor-pointer min-h-[48px] ${
                    isSelected
                      ? "bg-primary/10 border-primary text-primary font-bold shadow-xs"
                      : "bg-card border-border/80 text-foreground hover:bg-muted/60"
                  }`}
                >
                  <div className="space-y-0.5">
                    <p className="text-sm font-bold">{opt.label}</p>
                    <p className="text-xs text-muted-foreground">{opt.sub}</p>
                  </div>
                  {isSelected && <Check className="size-4 text-primary shrink-0" />}
                </button>
              );
            })}
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
