import React from "react";
import { RouteOverviewResponse } from "@/features/flights";
import { Clock, MapPin, Calendar, Plane, ShieldCheck, Sparkles, Navigation } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface RouteOverviewHeaderProps {
  route: RouteOverviewResponse;
}

export function RouteOverviewHeader({ route }: RouteOverviewHeaderProps) {
  const nauticalMiles = Math.round(route.distanceKm * 0.539957);

  return (
    <div className="bg-brand-navy text-white rounded-3xl p-6 sm:p-9 border border-white/10 space-y-7 shadow-xl overflow-hidden relative">
      {/* Subtle Background Radial Radar Grid Accent */}
      <div className="absolute -right-20 -top-20 size-80 rounded-full bg-primary/10 blur-3xl pointer-events-none" />

      {/* Top Tag & Title */}
      <div className="space-y-3 relative z-10">
        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-xs font-bold text-white">
            <Plane className="size-3.5 text-primary rotate-45" />
            <span>Aviation Route Intelligence</span>
          </div>
          <Badge variant="outline" className="text-[11px] font-mono font-bold text-eco-green border-eco-green/40 bg-eco-green/10">
            <ShieldCheck className="size-3 mr-1" /> Verified GDS Schedule
          </Badge>
        </div>

        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-heading tracking-tight leading-tight">
          Flights from {route.fromPlace.cityName} ({route.fromPlace.iata}) to {route.toPlace.cityName} ({route.toPlace.iata})
        </h1>
        <p className="text-xs sm:text-sm text-white/75 max-w-3xl leading-relaxed">
          Comprehensive direct route guide between {route.fromPlace.airportName} ({route.fromPlace.iata}) and {route.toPlace.airportName} ({route.toPlace.iata}). Compare non-stop frequencies, average durations, and seasonal historical fares.
        </p>
      </div>

      {/* Visual Great-Circle Route Graphic */}
      <div className="bg-white/5 border border-white/10 rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row items-center justify-between gap-4 relative z-10">
        {/* Origin Station */}
        <div className="flex items-center gap-3 text-left w-full sm:w-auto">
          <div className="size-10 rounded-xl bg-primary/20 border border-primary/40 flex items-center justify-center font-mono font-black text-sm text-white shrink-0">
            {route.fromPlace.iata}
          </div>
          <div>
            <p className="font-heading font-bold text-sm text-white">{route.fromPlace.cityName}</p>
            <p className="text-[11px] text-white/60 truncate max-w-[160px]">{route.fromPlace.airportName}</p>
          </div>
        </div>

        {/* Flight Path Stem */}
        <div className="flex-1 w-full flex flex-col items-center px-4 space-y-1">
          <div className="flex items-center justify-between w-full text-[11px] font-mono text-white/70">
            <span className="flex items-center gap-1">
              <Clock className="size-3 text-primary" /> {route.averageFlightTime} Non-stop
            </span>
            <span>{route.distanceKm.toLocaleString()} km ({nauticalMiles.toLocaleString()} nm)</span>
          </div>

          <div className="relative w-full flex items-center">
            <div className="h-0.5 w-full bg-gradient-to-r from-primary via-primary to-eco-green rounded-full" />
            <div className="absolute left-1/2 -translate-x-1/2 size-6 rounded-full bg-primary flex items-center justify-center shadow-xs">
              <Plane className="size-3 text-white rotate-90" />
            </div>
          </div>
        </div>

        {/* Destination Station */}
        <div className="flex items-center gap-3 text-left sm:text-right w-full sm:w-auto justify-start sm:justify-end">
          <div className="order-2 sm:order-1">
            <p className="font-heading font-bold text-sm text-white">{route.toPlace.cityName}</p>
            <p className="text-[11px] text-white/60 truncate max-w-[160px]">{route.toPlace.airportName}</p>
          </div>
          <div className="size-10 rounded-xl bg-eco-green/20 border border-eco-green/40 flex items-center justify-center font-mono font-black text-sm text-white shrink-0 order-1 sm:order-2">
            {route.toPlace.iata}
          </div>
        </div>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5 pt-2 relative z-10">
        <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 space-y-1">
          <span className="text-[11px] text-white/60 flex items-center gap-1 font-medium">
            <Clock className="size-3.5 text-primary" />
            Avg. Duration
          </span>
          <p className="text-base sm:text-lg font-bold font-mono text-white">{route.averageFlightTime}</p>
        </div>

        <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 space-y-1">
          <span className="text-[11px] text-white/60 flex items-center gap-1 font-medium">
            <Navigation className="size-3.5 text-primary" />
            Great-Circle Distance
          </span>
          <p className="text-base sm:text-lg font-bold font-mono text-white">
            {route.distanceKm.toLocaleString()} km
          </p>
        </div>

        <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 space-y-1">
          <span className="text-[11px] text-white/60 flex items-center gap-1 font-medium">
            <Calendar className="size-3.5 text-primary" />
            Cheapest Month
          </span>
          <p className="text-base sm:text-lg font-bold text-eco-green flex items-center gap-1 font-mono">
            <Sparkles className="size-3" />
            {route.cheapestMonth}
          </p>
        </div>

        <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 space-y-1">
          <span className="text-[11px] text-white/60 flex items-center gap-1 font-medium">
            <Plane className="size-3.5 text-primary" />
            Direct Airlines
          </span>
          <p className="text-base sm:text-lg font-bold text-white font-mono">
            {route.directAirlines.length} Operating Carriers
          </p>
        </div>
      </div>
    </div>
  );
}


