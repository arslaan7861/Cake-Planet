"use client";

import * as React from "react";
import { ArrowLeftRight, PlaneTakeoff, PlaneLanding, MapPin } from "lucide-react";
import { useGSAP } from "@gsap/react";
import { gsap, prefersReducedMotion, GSAP_EASING } from "@/lib/motion";
import { useAirportAutocompleteQuery } from "@/features/flights";
import { Place } from "@/types/flight";

interface AirportSelectorProps {
  origin: Place | null;
  destination: Place | null;
  onOriginChange: (place: Place | null) => void;
  onDestinationChange: (place: Place | null) => void;
}

const getPlaceDisplayName = (place: Place | null | undefined): string => {
  if (!place) return "";
  const city = place.cityName || place.city_name || place.name || "";
  return place.iata ? `${city} (${place.iata})` : city;
};

const getPlaceSubtitle = (place: Place | null | undefined): string => {
  if (!place) return "";
  const city = place.cityName || place.city_name || "";
  const country = place.countryName || place.country_name || "";
  return [city, country].filter(Boolean).join(", ");
};

export function AirportSelector({
  origin,
  destination,
  onOriginChange,
  onDestinationChange,
}: AirportSelectorProps) {
  const [prevOrigin, setPrevOrigin] = React.useState(origin);
  const [originQuery, setOriginQuery] = React.useState(() => getPlaceDisplayName(origin));
  if (origin !== prevOrigin) {
    setPrevOrigin(origin);
    setOriginQuery(getPlaceDisplayName(origin));
  }

  const [prevDest, setPrevDest] = React.useState(destination);
  const [destQuery, setDestQuery] = React.useState(() => getPlaceDisplayName(destination));
  if (destination !== prevDest) {
    setPrevDest(destination);
    setDestQuery(getPlaceDisplayName(destination));
  }

  const [isOriginOpen, setIsOriginOpen] = React.useState(false);
  const [isDestOpen, setIsDestOpen] = React.useState(false);

  const swapButtonRef = React.useRef<HTMLButtonElement>(null);
  const swapIconRef = React.useRef<SVGSVGElement>(null);
  const rotationRef = React.useRef<number>(0);

  const { data: originData } = useAirportAutocompleteQuery(originQuery);
  const { data: destData } = useAirportAutocompleteQuery(destQuery);

  const originPlaces = originData?.places ?? [];
  const destPlaces = destData?.places ?? [];

  const handleSwap = () => {
    // GSAP 180-deg flip animation
    if (swapIconRef.current && !prefersReducedMotion()) {
      rotationRef.current += 180;
      gsap.to(swapIconRef.current, {
        rotate: rotationRef.current,
        duration: 0.35,
        ease: GSAP_EASING.bounce,
      });
    }

    const tempOrigin = origin;
    const tempOriginQuery = originQuery;

    onOriginChange(destination);
    setOriginQuery(destQuery);

    onDestinationChange(tempOrigin);
    setDestQuery(tempOriginQuery);
  };

  const originWrapperRef = React.useRef<HTMLDivElement>(null);
  const destWrapperRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (originWrapperRef.current && !originWrapperRef.current.contains(event.target as Node)) {
        setIsOriginOpen(false);
      }
      if (destWrapperRef.current && !destWrapperRef.current.contains(event.target as Node)) {
        setIsDestOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="relative flex flex-col md:flex-row items-stretch md:items-center gap-2 md:gap-0 w-full bg-card rounded-2xl border border-border/80 shadow-xs p-1.5 md:p-1">
      {/* Origin Input */}
      <div ref={originWrapperRef} className="relative flex-1 w-full min-h-[44px]">
        <div
          onClick={() => {
            setIsOriginOpen(true);
          }}
          className="flex items-center gap-3 px-3.5 py-2.5 rounded-xl hover:bg-muted/40 transition-colors cursor-text min-h-[44px]"
        >
          <PlaneTakeoff className="size-5 text-muted-foreground shrink-0" />
          <div className="flex-1 flex flex-col min-w-0">
            <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">From</span>
            <input
              type="text"
              placeholder="Country, city or airport"
              value={originQuery}
              onChange={(e) => {
                setOriginQuery(e.target.value);
                setIsOriginOpen(true);
              }}
              onFocus={() => setIsOriginOpen(true)}
              className="bg-transparent text-sm font-semibold text-foreground focus:outline-none placeholder:text-muted-foreground/60 w-full truncate"
            />
          </div>
        </div>

        {/* Origin Autocomplete Dropdown */}
        {isOriginOpen && originPlaces.length > 0 && (
          <div className="absolute top-full left-0 mt-2 w-full md:w-80 bg-popover text-popover-foreground border border-border rounded-2xl shadow-xl z-50 overflow-hidden py-1.5 max-h-64 overflow-y-auto">
            {originPlaces.map((place) => (
              <button
                key={place.id}
                type="button"
                onClick={() => {
                  onOriginChange(place);
                  setOriginQuery(getPlaceDisplayName(place));
                  setIsOriginOpen(false);
                }}
                className="w-full text-left px-4 py-3 hover:bg-muted/60 flex items-center justify-between gap-3 transition-colors cursor-pointer min-h-[44px]"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <MapPin className="size-4 text-primary shrink-0" />
                  <div className="truncate">
                    <p className="text-sm font-semibold text-foreground truncate">{place.name}</p>
                    <p className="text-xs text-muted-foreground truncate">{getPlaceSubtitle(place)}</p>
                  </div>
                </div>
                <span className="text-xs font-bold font-mono px-2 py-0.5 rounded-md bg-muted text-foreground border border-border/60">
                  {place.iata}
                </span>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Swap Button with 44px min touch target */}
      <button
        ref={swapButtonRef}
        type="button"
        onClick={handleSwap}
        title="Swap origin and destination"
        aria-label="Swap origin and destination"
        className="self-center shrink-0 size-9 md:size-8 rounded-full bg-background border border-border shadow-xs flex items-center justify-center hover:bg-muted hover:border-primary/50 text-muted-foreground hover:text-primary transition-all md:-mx-3.5 z-10 cursor-pointer group min-w-[36px] min-h-[36px]"
      >
        <ArrowLeftRight ref={swapIconRef} className="size-4 text-muted-foreground group-hover:text-primary transition-colors" />
      </button>

      {/* Destination Input */}
      <div ref={destWrapperRef} className="relative flex-1 w-full min-h-[44px]">
        <div
          onClick={() => {
            setIsDestOpen(true);
          }}
          className="flex items-center gap-3 px-3.5 py-2.5 rounded-xl hover:bg-muted/40 transition-colors cursor-text min-h-[44px]"
        >
          <PlaneLanding className="size-5 text-muted-foreground shrink-0" />
          <div className="flex-1 flex flex-col min-w-0">
            <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">To</span>
            <input
              type="text"
              placeholder="Country, city or airport"
              value={destQuery}
              onChange={(e) => {
                setDestQuery(e.target.value);
                setIsDestOpen(true);
              }}
              onFocus={() => setIsDestOpen(true)}
              className="bg-transparent text-sm font-semibold text-foreground focus:outline-none placeholder:text-muted-foreground/60 w-full truncate"
            />
          </div>
        </div>

        {/* Destination Autocomplete Dropdown */}
        {isDestOpen && destPlaces.length > 0 && (
          <div className="absolute top-full left-0 md:right-0 md:left-auto mt-2 w-full md:w-80 bg-popover text-popover-foreground border border-border rounded-2xl shadow-xl z-50 overflow-hidden py-1.5 max-h-64 overflow-y-auto">
            {destPlaces.map((place) => (
              <button
                key={place.id}
                type="button"
                onClick={() => {
                  onDestinationChange(place);
                  setDestQuery(getPlaceDisplayName(place));
                  setIsDestOpen(false);
                }}
                className="w-full text-left px-4 py-3 hover:bg-muted/60 flex items-center justify-between gap-3 transition-colors cursor-pointer min-h-[44px]"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <MapPin className="size-4 text-primary shrink-0" />
                  <div className="truncate">
                    <p className="text-sm font-semibold text-foreground truncate">{place.name}</p>
                    <p className="text-xs text-muted-foreground truncate">{getPlaceSubtitle(place)}</p>
                  </div>
                </div>
                <span className="text-xs font-bold font-mono px-2 py-0.5 rounded-md bg-muted text-foreground border border-border/60">
                  {place.iata}
                </span>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
