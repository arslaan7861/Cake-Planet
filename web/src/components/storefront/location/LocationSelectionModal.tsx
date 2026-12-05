"use client";

import React, { useState, useMemo } from "react";
import {
  MapPin,
  Search,
  Sparkles,
  CheckCircle2,
  Navigation,
  Compass,
  ShieldCheck,
  ArrowRight,
  Zap,
  Truck,
  Clock,
  Plane,
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { DESTINATION_HUBS, type HubLocation } from "@cake-planet/shared/location";
import { cn } from "@/lib/utils";

interface LocationSelectionModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  selectedHub: HubLocation;
  onSelectHub: (hub: HubLocation) => void;
}

export function LocationSelectionModal({
  open,
  onOpenChange,
  selectedHub,
  onSelectHub,
}: LocationSelectionModalProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeHub, setActiveHub] = useState<HubLocation>(selectedHub);

  // Filter hubs based on search input
  const filteredHubs = useMemo(() => {
    if (!searchQuery.trim()) return DESTINATION_HUBS;
    const q = searchQuery.toLowerCase();
    return DESTINATION_HUBS.filter(
      (hub) =>
        hub.city.toLowerCase().includes(q) ||
        hub.name.toLowerCase().includes(q) ||
        hub.address.toLowerCase().includes(q) ||
        hub.pincodePrefix.includes(q)
    );
  }, [searchQuery]);

  const handleConfirm = () => {
    onSelectHub(activeHub);
    onOpenChange(false);
  };

  const handleAutoDetect = () => {
    // Default to flagship Mumbai
    const mumbai = DESTINATION_HUBS.find((h) => h.id === "mumbai-bandra") || DESTINATION_HUBS[0];
    setActiveHub(mumbai);
    setSearchQuery("Mumbai, Bandra West 400050");
  };

  const getHubIcon = (hubType: HubLocation["hubType"]) => {
    switch (hubType) {
      case "flagship":
        return <Zap className="size-3.5 text-[#971739]" />;
      case "artisan-kitchen":
        return <Truck className="size-3.5 text-[#3C6848]" />;
      case "boutique-partner":
        return <Clock className="size-3.5 text-[#B5882D]" />;
      case "global-suite":
        return <Plane className="size-3.5 text-[#4A607A]" />;
      default:
        return <MapPin className="size-3.5 text-[#971739]" />;
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        showCloseButton={true}
        className="max-w-2xl p-0 overflow-hidden rounded-[24px] border border-[rgba(69,52,41,0.12)] bg-[#FDFBF7] text-[#2A1E17] shadow-[0_20px_48px_-8px_rgba(42,30,23,0.22),0_4px_16px_rgba(42,30,23,0.06)]"
      >
        {/* Top Decorative Gold Thread Header Accent */}
        <div className="h-1.5 w-full bg-gradient-to-r from-[#B5882D] via-[#B8324F] to-[#E6BE65]" />

        {/* Scrollable Modal Content */}
        <div className="p-6 sm:p-8 max-h-[80vh] overflow-y-auto flex flex-col gap-6">
          {/* Header & Artisanal Cloche Emblem */}
          <div className="text-center flex flex-col items-center gap-2 pt-1">
            <div className="size-14 rounded-full bg-[#FFD9DC]/60 text-[#971739] flex items-center justify-center shadow-inner">
              <svg
                className="size-8 text-[#971739]"
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.6"
                viewBox="0 0 24 24"
              >
                <path d="M12 4a1 1 0 1 0 0-2 1 1 0 0 0 0 2z" fill="currentColor" />
                <path d="M4 17h16" />
                <path d="M5 17a7 7 0 0 1 14 0" />
                <path d="M3 20h18a1 1 0 0 1 0 2H3a1 1 0 0 1 0-2z" />
                <ellipse cx="12" cy="12" rx="10" ry="3.5" stroke="currentColor" strokeDasharray="1 2.5" transform="rotate(-15 12 12)" />
              </svg>
            </div>

            <div className="flex items-center gap-1.5 text-[#B5882D]">
              <Sparkles className="size-3.5" />
              <span className="font-sans text-[11px] font-bold uppercase tracking-widest">
                Delivery Location
              </span>
              <Sparkles className="size-3.5" />
            </div>

            <DialogTitle className="font-serif text-2xl sm:text-3xl font-medium tracking-tight text-[#2A1E17]">
              Where should we deliver your cake?
            </DialogTitle>

            <p className="font-sans text-sm text-[#786557] max-w-lg leading-relaxed">
              Pick your city to see fresh cakes available near you and today&apos;s delivery slots.
            </p>
          </div>

          {/* Location Search Bar & Auto-Detect Button */}
          <div className="flex flex-col gap-1.5">
            <div className="flex items-center justify-between text-xs font-semibold text-[#1C1C17]">
              <span>Search city, area, or pincode</span>
              <span className="text-[#786557] font-normal text-[11px]">
                Available in {DESTINATION_HUBS.length} cities
              </span>
            </div>

            <div className="relative flex items-center rounded-2xl bg-white border border-[rgba(69,52,41,0.14)] shadow-xs focus-within:ring-2 focus-within:ring-[#B8324F]/20 focus:border-[#B8324F] transition-all">
              <Search className="absolute left-4 size-4 text-[#786557] pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Enter city, district, or pincode (e.g. 400050)..."
                className="w-full h-12 pl-11 pr-28 bg-transparent font-sans text-xs sm:text-sm text-[#1C1C17] placeholder:text-[#786557]/60 outline-none"
              />
              <button
                type="button"
                onClick={handleAutoDetect}
                className="absolute right-2.5 px-3 py-1.5 rounded-full bg-[#F2ECE1] hover:bg-[#E8DFD0] text-[#971739] font-sans text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer shadow-xs active:scale-95"
              >
                <Navigation className="size-3 text-[#971739]" />
                <span className="hidden sm:inline">Auto-detect</span>
              </button>
            </div>
          </div>

          {/* Dynamic Engine Explanatory Notice */}
          <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-[#F8F4EC] border border-[rgba(69,52,41,0.08)] shadow-xs">
            <div className="size-7 rounded-full bg-[#FFDEA8] text-[#664800] flex items-center justify-center shrink-0 mt-0.5">
              <Compass className="size-4" />
            </div>
            <p className="font-sans text-xs text-[#584143] leading-relaxed">
              <strong className="text-[#1C1C17] font-semibold">Live City Menu:</strong> Available cakes, prices, and delivery times update automatically for the city you choose.
            </p>
          </div>

          {/* Popular Destination Hubs Grid */}
          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between text-xs">
              <span className="font-sans font-bold uppercase tracking-wider text-[#786557]">
                Popular Cities
              </span>
              <span className="text-[#1E7E4E] flex items-center gap-1.5 font-semibold">
                <span className="size-1.5 rounded-full bg-[#1E7E4E] inline-block" />
                Delivering Now
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {filteredHubs.map((hub) => {
                const isSelected = activeHub.id === hub.id;
                return (
                  <button
                    key={hub.id}
                    type="button"
                    onClick={() => setActiveHub(hub)}
                    className={cn(
                      "group flex flex-col items-start p-3.5 rounded-2xl text-left transition-all duration-200 shadow-xs relative overflow-hidden cursor-pointer",
                      isSelected
                        ? "bg-[#FFD9DC]/40 text-[#1C1C17] ring-2 ring-[#971739]"
                        : "bg-white hover:bg-[#F8F4EC] border border-[rgba(69,52,41,0.08)] text-[#1C1C17]"
                    )}
                  >
                    <div className="w-full flex items-center justify-between mb-1">
                      <span className="font-serif font-bold text-base text-[#1C1C17]">
                        {hub.city}
                      </span>
                      {isSelected && (
                        <CheckCircle2 className="size-4 text-[#971739]" />
                      )}
                    </div>

                    <div className="inline-flex items-center gap-1 text-[10px] font-sans font-bold uppercase tracking-tight text-[#971739]">
                      {getHubIcon(hub.hubType)}
                      <span>{hub.speedTag}</span>
                    </div>

                    <span className="text-[11px] font-sans text-[#786557] mt-1 line-clamp-1">
                      {hub.name}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Dual Fulfillment Architecture Note */}
          <div className="p-3.5 rounded-2xl bg-[#F8F4EC] border border-[rgba(69,52,41,0.08)] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-2.5">
              <ShieldCheck className="size-5 text-[#971739] shrink-0" />
              <div className="flex flex-col">
                <span className="font-semibold text-[#1C1C17]">Chilled Delivery Guarantee</span>
                <span className="text-[#786557]">
                  Baked fresh by our kitchen or a trusted local partner, kept chilled at {activeHub.transitTemperature}.
                </span>
              </div>
            </div>
            <a
              href="/vitrine"
              className="text-[#971739] font-bold hover:underline whitespace-nowrap self-end sm:self-center text-[11px]"
            >
              Delivery Policy →
            </a>
          </div>
        </div>

        {/* Modal Fixed Sticky Footer */}
        <div className="p-4 sm:px-8 sm:py-4 bg-[#F2ECE1] border-t border-[rgba(69,52,41,0.08)] flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-xs font-sans">
            <span className="size-2 rounded-full bg-[#1E7E4E] inline-block animate-pulse shrink-0" />
            <span className="text-[#584143]">
              Selected: <strong className="text-[#1C1C17] font-semibold">{activeHub.city} ({activeHub.name})</strong>
            </span>
          </div>

          <Button
            type="button"
            onClick={handleConfirm}
            size="default"
            className="w-full sm:w-auto gap-2 shadow-cocoa-card"
          >
            <span>Confirm City &amp; Browse Cakes</span>
            <ArrowRight className="size-4" />
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
