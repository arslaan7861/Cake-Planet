"use client";

import React from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { ItineraryDetailsView } from "@/components/flights/details/ItineraryDetailsView";

export interface ResolvedSegment {
  id: string;
  departureTime: string;
  arrivalTime: string;
  durationMinutes: number;
  marketingFlightNumber: string;
  aircraftType?: string;
  cabinClass: string;
  origin?: { name: string; cityName: string; iata: string };
  destination?: { name: string; cityName: string; iata: string };
  marketingCarrier?: { name: string; logoUrl: string; iata: string };
  originTerminal?: string;
  destinationTerminal?: string;
}

export interface ResolvedLeg {
  id: string;
  departureTime: string;
  arrivalTime: string;
  durationMinutes: number;
  stopCount: number;
  layoverDurations?: number[];
  origin?: { name: string; cityName: string; iata: string };
  destination?: { name: string; cityName: string; iata: string };
  segments: (ResolvedSegment | null)[];
}

export interface ResolvedPricingOption {
  agentId: string;
  price: number;
  currency: string;
  deepLink: string;
  agent?: { name: string; rating: number; isDirect: boolean; logoUrl: string; feedbackCount?: number };
  baggageAllowance?: { cabinBagIncluded?: boolean; checkedBagIncluded?: boolean; maxWeightKg?: number };
}

export interface DenormalizedItinerary {
  id: string;
  cheapestPrice: number;
  fastestDuration: number;
  bestScore: number;
  isEcoFriendly?: boolean;
  co2EmissionsKg?: number;
  co2SavingsPct?: number;
  legs: (ResolvedLeg | null)[];
  pricingOptions: ResolvedPricingOption[];
}

interface FlightSegmentModalProps {
  isOpen: boolean;
  onClose: () => void;
  itinerary: DenormalizedItinerary | null;
}

export function FlightSegmentModal({
  isOpen,
  onClose,
  itinerary,
}: FlightSegmentModalProps) {
  if (!itinerary) return null;

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-5xl sm:max-w-3xl md:max-w-4xl lg:max-w-5xl w-full max-h-[90vh] overflow-y-auto overflow-x-hidden p-4 sm:p-6 md:p-8 gap-0 rounded-2xl sm:rounded-3xl">
        <DialogHeader className="p-1 pb-4 border-b border-border/80 sticky top-0 bg-popover z-10 -mt-2 -mx-2 px-3 pt-2">
          <div className="flex items-center justify-between pr-10">
            <div>
              <DialogTitle className="text-xl sm:text-2xl font-heading font-black text-foreground">
                Flight Details & Booking
              </DialogTitle>
              <DialogDescription className="text-xs sm:text-sm text-muted-foreground mt-1">
                Complete itinerary connection breakdown and verified transparent rates.
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>

        <div className="pt-4 pb-2">
          <ItineraryDetailsView
            itinerary={itinerary}
            layoutMode="drawer"
          />
        </div>
      </DialogContent>
    </Dialog>
  );
}

// Export as FlightSegmentDrawer for backward compatibility
export { FlightSegmentModal as FlightSegmentDrawer };

