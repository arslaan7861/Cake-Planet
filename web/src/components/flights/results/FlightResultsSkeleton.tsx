"use client";

import { Skeleton } from "@/components/ui/skeleton";

export function FlightResultsSkeleton() {
  return (
    <div className="space-y-4 w-full">
      {Array.from({ length: 4 }).map((_, i) => (
        <div
          key={i}
          className="bg-card rounded-xl border border-border/80 shadow-xs p-5 space-y-4"
        >
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            {/* Airline & Times */}
            <div className="flex items-center gap-4 flex-1">
              <Skeleton className="size-10 rounded-full shrink-0" />
              <div className="space-y-2 flex-1">
                <div className="flex items-center gap-6">
                  <Skeleton className="h-5 w-24" />
                  <Skeleton className="h-3 w-32" />
                  <Skeleton className="h-5 w-24" />
                </div>
                <Skeleton className="h-3 w-40" />
              </div>
            </div>

            {/* Price & CTA */}
            <div className="flex items-center md:flex-col items-end gap-3 shrink-0 border-t md:border-t-0 pt-3 md:pt-0">
              <Skeleton className="h-7 w-20" />
              <Skeleton className="h-9 w-28 rounded-lg" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
