"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Search, Sparkles, Zap, Leaf, Compass, DollarSign } from "lucide-react";
import { useGSAP } from "@gsap/react";
import { gsap, prefersReducedMotion, GSAP_EASING } from "@/lib/motion";
import { Button } from "@/components/ui/button";
import { CabinClass, Place } from "@/types/flight";
import { TripTypeSelector, TripType } from "./TripTypeSelector";
import { AirportSelector } from "./AirportSelector";
import { DateRangePicker } from "./DateRangePicker";
import { PassengerCabinPopover } from "./PassengerCabinPopover";
import { SearchOptions } from "./SearchOptions";

export interface FlightSearchParams {
  origin: Place | null;
  destination: Place | null;
  tripType: TripType;
  departureDate: string;
  returnDate: string;
  adults: number;
  children: number;
  infants: number;
  cabinClass: CabinClass;
  directOnly: boolean;
}

interface FlightSearchHeroProps {
  initialValues?: Partial<FlightSearchParams>;
  onSearch?: (params: FlightSearchParams) => void;
  isLoading?: boolean;
}

export function FlightSearchHero({
  initialValues,
  onSearch,
  isLoading = false,
}: FlightSearchHeroProps) {
  const router = useRouter();
  const heroContainerRef = React.useRef<HTMLDivElement>(null);

  const [origin, setOrigin] = React.useState<Place | null>(
    initialValues?.origin || {
      id: "DEL",
      iata: "DEL",
      name: "Indira Gandhi International Airport",
      cityName: "New Delhi",
      countryName: "India",
      countryCode: "IN",
      type: "airport",
    }
  );

  const [destination, setDestination] = React.useState<Place | null>(
    initialValues?.destination || {
      id: "BOM",
      iata: "BOM",
      name: "Chhatrapati Shivaji Maharaj Intl",
      cityName: "Mumbai",
      countryName: "India",
      countryCode: "IN",
      type: "airport",
    }
  );

  const [tripType, setTripType] = React.useState<TripType>(
    initialValues?.tripType || "roundtrip"
  );
  const [departureDate, setDepartureDate] = React.useState<string>(() => {
    if (initialValues?.departureDate) return initialValues.departureDate;
    return new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)
      .toISOString()
      .split("T")[0];
  });
  const [returnDate, setReturnDate] = React.useState<string>(() => {
    if (initialValues?.returnDate) return initialValues.returnDate;
    return new Date(Date.now() + 14 * 24 * 60 * 60 * 1000)
      .toISOString()
      .split("T")[0];
  });
  const [adults, setAdults] = React.useState<number>(initialValues?.adults || 1);
  const [childrenCount, setChildrenCount] = React.useState<number>(
    initialValues?.children || 0
  );
  const [infants, setInfants] = React.useState<number>(initialValues?.infants || 0);
  const [cabinClass, setCabinClass] = React.useState<CabinClass>(
    initialValues?.cabinClass || "economy"
  );
  const [directOnly, setDirectOnly] = React.useState<boolean>(
    initialValues?.directOnly || false
  );
  const [activeIntent, setActiveIntent] = React.useState<string | null>(null);

  // Quick intent preset handlers
  const handleIntentClick = (intentKey: string) => {
    if (activeIntent === intentKey) {
      setActiveIntent(null);
      return;
    }
    setActiveIntent(intentKey);

    if (intentKey === "direct") {
      setDirectOnly(true);
    } else if (intentKey === "eco") {
      setDirectOnly(false);
    } else if (intentKey === "deals") {
      setTripType("roundtrip");
    }
  };

  // GSAP Scoped Entrance Animation
  useGSAP(
    () => {
      if (prefersReducedMotion() || !heroContainerRef.current) return;

      const tl = gsap.timeline({ defaults: { ease: GSAP_EASING.smooth } });

      tl.fromTo(
        ".gsap-hero-badge",
        { opacity: 0, y: -12 },
        { opacity: 1, y: 0, duration: 0.45 }
      )
        .fromTo(
          ".gsap-hero-title",
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.55 },
          "-=0.2"
        )
        .fromTo(
          ".gsap-hero-subtitle",
          { opacity: 0, y: 15 },
          { opacity: 1, y: 0, duration: 0.45 },
          "-=0.25"
        )
        .fromTo(
          ".gsap-intent-chips",
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.4 },
          "-=0.2"
        )
        .fromTo(
          ".gsap-search-card",
          { opacity: 0, y: 24, scale: 0.98 },
          { opacity: 1, y: 0, scale: 1, duration: 0.6 },
          "-=0.2"
        );
    },
    { scope: heroContainerRef }
  );

  const handleSearchClick = () => {
    if (!origin || !destination) return;

    const searchParams: FlightSearchParams = {
      origin,
      destination,
      tripType,
      departureDate,
      returnDate,
      adults,
      children: childrenCount,
      infants,
      cabinClass,
      directOnly,
    };

    if (onSearch) {
      onSearch(searchParams);
      return;
    }

    const query = new URLSearchParams({
      from: origin.id || origin.iata,
      to: destination.id || destination.iata,
      dept: departureDate,
      adults: adults.toString(),
      cabin: cabinClass,
    });

    if (tripType === "roundtrip" && returnDate) {
      query.set("ret", returnDate);
    }
    if (directOnly) {
      query.set("direct", "true");
    }

    router.push(`/flights?${query.toString()}`);
  };

  return (
    <div
      ref={heroContainerRef}
      className="relative bg-brand-navy text-brand-navy-foreground pt-10 sm:pt-16 pb-16 sm:pb-24 px-4 sm:px-6 lg:px-8 overflow-hidden"
    >
      {/* Background Decorative Radial Mesh & Aviation Grid Overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_center,oklch(0.26_0.07_250)_0%,transparent_70%)] pointer-events-none" />
      <div className="absolute top-0 right-1/4 -mt-20 size-96 bg-primary/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/3 -mb-20 size-80 bg-eco-green/15 rounded-full blur-3xl pointer-events-none" />
      
      {/* Subtle Aviation Dot Matrix */}
      <div
        className="absolute inset-0 opacity-[0.04] pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(var(--foreground) 1px, transparent 1px)`,
          backgroundSize: "24px 24px",
        }}
      />

      <div className="max-w-6xl mx-auto relative z-10 space-y-6 sm:space-y-8">
        {/* Hero Title & Subtitle */}
        <div className="space-y-3.5 max-w-3xl">
          <div className="gsap-hero-badge inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-xs font-semibold text-white/90 shadow-xs">
            <Sparkles className="size-3.5 text-primary" />
            <span>Next-Gen Flight Aggregation & AI Search</span>
          </div>

          <h1 className="gsap-hero-title text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight font-heading leading-[1.15] text-white">
            Fly smarter. Scan deeper. <br className="hidden sm:inline" />
            <span className="text-primary">Zero hidden fees</span> guaranteed.
          </h1>

          <p className="gsap-hero-subtitle text-sm sm:text-base text-white/75 leading-relaxed">
            Real-time live multi-GDS index across hundreds of airlines and global travel agencies. Transparent, tax-inclusive pricing with direct booking handoff.
          </p>

          {/* Quick-Intent Filter Chips */}
          <div className="gsap-intent-chips flex flex-wrap items-center gap-2 pt-1">
            <button
              type="button"
              onClick={() => handleIntentClick("direct")}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer min-h-[36px] ${
                activeIntent === "direct" || directOnly
                  ? "bg-primary text-primary-foreground font-bold shadow-xs scale-[1.02]"
                  : "bg-white/10 hover:bg-white/15 text-white/90 border border-white/10"
              }`}
            >
              <Zap className="size-3 text-deal" />
              <span>Non-Stop Only</span>
            </button>

            <button
              type="button"
              onClick={() => handleIntentClick("eco")}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer min-h-[36px] ${
                activeIntent === "eco"
                  ? "bg-eco-green text-eco-green-foreground font-bold shadow-xs scale-[1.02]"
                  : "bg-white/10 hover:bg-white/15 text-white/90 border border-white/10"
              }`}
            >
              <Leaf className="size-3 text-eco-green" />
              <span>Greener Flights (&lt; -20% CO₂)</span>
            </button>

            <button
              type="button"
              onClick={() => handleIntentClick("deals")}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer min-h-[36px] ${
                activeIntent === "deals"
                  ? "bg-deal text-deal-foreground font-bold shadow-xs scale-[1.02]"
                  : "bg-white/10 hover:bg-white/15 text-white/90 border border-white/10"
              }`}
            >
              <DollarSign className="size-3 text-primary" />
              <span>Under $300 Deals</span>
            </button>

            <button
              type="button"
              onClick={() => router.push("/explore")}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-white/10 hover:bg-white/15 text-white/90 border border-white/10 transition-all cursor-pointer min-h-[36px]"
            >
              <Compass className="size-3 text-white/80" />
              <span>Explore Everywhere</span>
            </button>
          </div>
        </div>

        {/* Floating Frosted Glass Search Module */}
        <div className="gsap-search-card bg-card/95 backdrop-blur-xl p-4 sm:p-6 rounded-3xl border border-border/80 shadow-2xl space-y-4">
          {/* Trip Type & Cabin Popover */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <TripTypeSelector value={tripType} onChange={setTripType} />
            <SearchOptions
              directOnly={directOnly}
              onDirectOnlyChange={setDirectOnly}
            />
          </div>

          {/* Core Search Inputs Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 items-center">
            {/* Airports */}
            <div className="lg:col-span-5">
              <AirportSelector
                origin={origin}
                destination={destination}
                onOriginChange={setOrigin}
                onDestinationChange={setDestination}
              />
            </div>

            {/* Dates */}
            <div className="lg:col-span-4">
              <DateRangePicker
                departureDate={departureDate}
                returnDate={returnDate}
                tripType={tripType}
                onDepartureChange={setDepartureDate}
                onReturnChange={setReturnDate}
              />
            </div>

            {/* Travelers / Cabin */}
            <div className="lg:col-span-3">
              <PassengerCabinPopover
                adults={adults}
                childrenCount={childrenCount}
                infants={infants}
                cabinClass={cabinClass}
                onPassengersChange={({ adults, children, infants }) => {
                  setAdults(adults);
                  setChildrenCount(children);
                  setInfants(infants);
                }}
                onCabinClassChange={setCabinClass}
              />
            </div>
          </div>

          {/* Search Button CTA & Transparency Note */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2 border-t border-border/60">
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <span className="size-1.5 rounded-full bg-eco-green" />
              <span>All fares include mandatory taxes & carrier surcharges.</span>
            </div>

            <Button
              size="lg"
              onClick={handleSearchClick}
              disabled={isLoading || !origin || !destination}
              className="w-full sm:w-auto px-8 min-h-[44px] font-bold text-base shadow-lg cursor-pointer flex items-center justify-center gap-2 rounded-xl transition-transform active:scale-[0.98]"
            >
              <Search className="size-5" />
              {isLoading ? "Searching Live Index..." : "Search Flights"}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
