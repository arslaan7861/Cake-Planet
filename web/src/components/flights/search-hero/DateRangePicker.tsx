"use client";

import * as React from "react";
import { Calendar as CalendarIcon } from "lucide-react";
import { TripType } from "./TripTypeSelector";

interface DateRangePickerProps {
  departureDate: string;
  returnDate: string;
  tripType: TripType;
  onDepartureChange: (date: string) => void;
  onReturnChange: (date: string) => void;
}

export function DateRangePicker({
  departureDate,
  returnDate,
  tripType,
  onDepartureChange,
  onReturnChange,
}: DateRangePickerProps) {
  const isRoundTrip = tripType === "roundtrip";

  return (
    <div className="flex items-center gap-1 bg-card rounded-xl border border-border/80 shadow-sm p-1.5 md:p-1 w-full">
      {/* Depart Date */}
      <div className="flex-1 flex items-center gap-3 px-3.5 py-2 rounded-lg hover:bg-muted/40 transition-colors">
        <CalendarIcon className="size-5 text-muted-foreground shrink-0" />
        <div className="flex flex-col min-w-0">
          <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">Depart</span>
          <input
            type="date"
            value={departureDate}
            onChange={(e) => onDepartureChange(e.target.value)}
            className="bg-transparent text-sm font-semibold text-foreground focus:outline-none cursor-pointer"
          />
        </div>
      </div>

      {/* Return Date (if roundtrip) */}
      {isRoundTrip && (
        <>
          <div className="w-px h-8 bg-border shrink-0" />
          <div className="flex-1 flex items-center gap-3 px-3.5 py-2 rounded-lg hover:bg-muted/40 transition-colors">
            <CalendarIcon className="size-5 text-muted-foreground shrink-0" />
            <div className="flex flex-col min-w-0">
              <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">Return</span>
              <input
                type="date"
                value={returnDate}
                min={departureDate}
                onChange={(e) => onReturnChange(e.target.value)}
                className="bg-transparent text-sm font-semibold text-foreground focus:outline-none cursor-pointer"
              />
            </div>
          </div>
        </>
      )}
    </div>
  );
}
