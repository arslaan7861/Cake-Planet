"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  MapPin,
  Search,
  Heart,
  ShoppingBag,
  ChevronDown,
  Menu,
  X,
  Navigation,
  User,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { LocationSelectionModal } from "@/components/storefront/location/LocationSelectionModal";
import { DESTINATION_HUBS, type HubLocation } from "@cake-planet/shared/location";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Birthday & Party Cakes", href: "/vitrine" },
  { label: "Custom Tier Cakes", href: "/vitrine?cat=tiers" },
  { label: "Pastries & Slices", href: "/vitrine?cat=slices" },
  { label: "Cookies & Macarons", href: "/vitrine?cat=macarons" },
  { label: "Fresh Breads & Bakes", href: "/vitrine?cat=bakes" },
];

export function StorefrontNavbar() {
  const pathname = usePathname();
  const [isEgglessOnly, setIsEgglessOnly] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [locationModalOpen, setLocationModalOpen] = useState(false);
  const [currentHub, setCurrentHub] = useState<HubLocation>(DESTINATION_HUBS[0]);

  return (
    <>
      <LocationSelectionModal
        open={locationModalOpen}
        onOpenChange={setLocationModalOpen}
        selectedHub={currentHub}
        onSelectHub={setCurrentHub}
      />
      <header className="sticky top-0 z-50 w-full border-b border-[rgba(69,52,41,0.08)] bg-[#FDFBF7]/90 backdrop-blur-md shadow-[0_1px_8px_rgba(0,0,0,0.04)]">
        {/* Top Bar: Delivery City Announcement */}
        <div className="w-full bg-[#ECE8E0] text-[#1C1C17] border-b border-[rgba(69,52,41,0.06)]">
          <div className="mx-auto flex max-w-[1360px] items-center justify-between gap-2 px-4 py-1.5 sm:px-6 lg:px-12 text-xs">
            <div className="flex items-center gap-2 min-w-0">
              <span className="relative flex size-2 items-center justify-center shrink-0">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-[#3C6848] opacity-75" />
                <span className="relative inline-flex size-2 rounded-full bg-[#3C6848]" />
              </span>
              <div className="flex items-center gap-1.5 font-sans truncate">
                <MapPin className="size-3.5 text-[#971739] shrink-0" />
                <span className="font-semibold text-[#1C1C17] truncate">
                  Delivering to {currentHub.city} ({currentHub.pincodePrefix})
                </span>
                <span className="hidden text-[#786557] md:inline">•</span>
                <span className="hidden text-[#584143] md:inline truncate">
                  {currentHub.name}: Fresh batch ready for {currentHub.deliverySpeed}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setLocationModalOpen(true)}
              className="inline-flex items-center gap-1 text-[11px] font-bold text-[#971739] hover:underline cursor-pointer shrink-0"
            >
              Change City
            </button>
          </div>
        </div>

        {/* Main Navbar Bar */}
        <div className="mx-auto flex max-w-[1360px] flex-col justify-between px-4 sm:px-6 lg:px-12">
          <div className="flex h-16 items-center justify-between gap-2 sm:gap-4">
            {/* Brand Identity & Location Pill */}
            <div className="flex items-center gap-4 lg:gap-6 shrink-0">
              <Link href="/" className="flex items-center gap-2.5 group">
                <span className="flex size-9 items-center justify-center rounded-full bg-[#FFD9DC]/60 text-[#971739] shrink-0">
                  <svg
                    className="size-5"
                    fill="none"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.8"
                    viewBox="0 0 24 24"
                  >
                    <path d="M12 4a1 1 0 1 0 0-2 1 1 0 0 0 0 2z" fill="currentColor" />
                    <path d="M4 17h16" />
                    <path d="M5 17a7 7 0 0 1 14 0" />
                    <path d="M3 20h18" />
                  </svg>
                </span>
                <div className="flex flex-col">
                  <span className="font-serif text-xl sm:text-2xl font-bold tracking-tight text-[#971739] group-hover:opacity-90 transition-opacity leading-none">
                    Cake Planet
                  </span>
                  <span className="font-sans text-[9px] sm:text-[10px] font-bold uppercase tracking-[0.1em] text-[#584143] mt-0.5">
                    Fresh Bakery &amp; Gifting
                  </span>
                </div>
              </Link>

              {/* City Selector Pill (Desktop XL) */}
              <button
                type="button"
                onClick={() => setLocationModalOpen(true)}
                className="hidden xl:flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[rgba(69,52,41,0.14)] hover:border-[#971739] text-[#1C1C17] hover:text-[#971739] transition-all shadow-xs text-left cursor-pointer"
              >
                <MapPin className="size-4 text-[#971739]" />
                <div className="flex items-center gap-1 font-sans text-xs">
                  <span className="text-[#584143]">Delivering to</span>
                  <span className="font-semibold text-[#1C1C17]">
                    {currentHub.city}, {currentHub.name}
                  </span>
                  <span className="text-[#971739] font-semibold underline ml-0.5">Change</span>
                  <ChevronDown className="size-3.5 text-[#786557]" />
                </div>
              </button>
            </div>

            {/* Search Bar (Tablet & Desktop) */}
            <div className="hidden md:flex flex-1 max-w-md mx-2 lg:mx-4">
              <div className="relative flex items-center w-full">
                <Search className="absolute left-3.5 size-4 text-[#786557] pointer-events-none" />
                <input
                  type="text"
                  placeholder="Search chocolate cakes, brownies, pastries..."
                  className="w-full h-10 lg:h-11 pl-10 pr-4 rounded-full bg-white border border-[rgba(69,52,41,0.14)] text-[#1C1C17] font-sans text-xs placeholder:text-[#786557]/60 shadow-[inset_0_1px_3px_rgba(69,52,41,0.06)] focus:outline-none focus:ring-2 focus:ring-[#B8324F]/20 focus:border-[#B8324F] transition-all"
                />
              </div>
            </div>

            {/* Actions & Utilities */}
            <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
              {/* Eggless Toggle Pill (Desktop LG+) */}
              <button
                type="button"
                role="switch"
                aria-checked={isEgglessOnly}
                onClick={() => setIsEgglessOnly(!isEgglessOnly)}
                className={cn(
                  "hidden lg:flex items-center gap-2 px-3 py-1.5 rounded-full border transition-all cursor-pointer font-sans text-xs font-semibold",
                  isEgglessOnly
                    ? "bg-[#E8F5EE] border-[#1E7E4E] text-[#1E7E4E]"
                    : "bg-[#BDEEC6]/35 border-[#3C6848]/20 text-[#244F32] hover:bg-[#BDEEC6]/50"
                )}
              >
                <span className={cn("size-2 rounded-full", isEgglessOnly ? "bg-[#1E7E4E]" : "bg-[#3C6848]")} />
                <span className="whitespace-nowrap">100% Eggless</span>
                <span
                  className={cn(
                    "relative inline-flex h-4 w-7 items-center rounded-full transition-colors",
                    isEgglessOnly ? "bg-[#1E7E4E]" : "bg-[#E6E2DA]"
                  )}
                >
                  <span
                    className={cn(
                      "inline-block size-3 transform rounded-full bg-white transition-transform shadow-xs",
                      isEgglessOnly ? "translate-x-3.5" : "translate-x-0.5"
                    )}
                  />
                </span>
              </button>

              {/* Currency Pill */}
              <button
                type="button"
                className="hidden sm:flex items-center gap-1 px-2.5 py-1.5 rounded-full border border-[rgba(69,52,41,0.14)] hover:border-[#971739] text-[#1C1C17] font-sans text-xs font-semibold transition-colors cursor-pointer"
              >
                <span>₹ INR</span>
                <ChevronDown className="size-3 text-[#786557]" />
              </button>

              {/* Wishlist Link */}
              <Link
                href="/vitrine"
                aria-label="Saved Cakes"
                className="size-9 sm:size-10 hidden sm:flex items-center justify-center rounded-full text-[#584143] hover:text-[#971739] hover:bg-[#F1EDE6] transition-colors"
              >
                <Heart className="size-5" />
              </Link>

              {/* Cart Button */}
              <Link href="/vitrine">
                <Button variant="default" size="sm" className="gap-1.5 sm:gap-2 px-3 sm:px-4 h-9 sm:h-10 shadow-xs">
                  <ShoppingBag className="size-4" />
                  <span className="sm:hidden font-sans text-xs font-bold">2</span>
                  <span className="hidden sm:inline font-sans text-xs tracking-wide">
                    2 Items • ₹1,498
                  </span>
                </Button>
              </Link>

              {/* Customer Account / Sign In */}
              <Link
                href="/login"
                aria-label="Sign In"
                className="hidden sm:flex size-9 items-center justify-center rounded-full border border-[rgba(69,52,41,0.14)] bg-white text-[#584143] hover:border-[#971739] hover:text-[#971739] transition-colors"
              >
                <User className="size-4" />
              </Link>

              {/* Mobile Hamburger Toggle */}
              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="flex md:hidden size-9 items-center justify-center rounded-full text-[#2A1E17] hover:bg-[#F1EDE6] cursor-pointer"
                aria-label="Toggle Navigation Menu"
              >
                {mobileMenuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
              </button>
            </div>
          </div>

          {/* Sub-Navbar Horizontal Category Scroll */}
          <nav
            aria-label="Cake Categories"
            className="flex items-center justify-start lg:justify-between gap-5 lg:gap-6 overflow-x-auto border-t border-[rgba(69,52,41,0.08)] py-2 text-xs font-sans font-semibold"
          >
            <div className="flex items-center gap-5 lg:gap-6">
              {NAV_LINKS.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.label}
                    href={link.href}
                    className={cn(
                      "whitespace-nowrap pb-1 transition-colors",
                      isActive
                        ? "text-[#971739] font-bold border-b-2 border-[#971739]"
                        : "text-[#584143] hover:text-[#971739]"
                    )}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </div>

            <Link
              href="/login"
              className="whitespace-nowrap pb-1 text-[#584143] hover:text-[#971739] transition-colors flex items-center gap-1.5 shrink-0"
            >
              <Navigation className="size-3.5 text-[#3C6848]" />
              <span>Track Order</span>
            </Link>
          </nav>
        </div>

        {/* Mobile Drawer Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-[rgba(69,52,41,0.08)] bg-[#FDFBF7] px-4 sm:px-6 py-4 shadow-lg animate-in fade-in-0 slide-in-from-top-2 duration-200">
            <div className="flex flex-col gap-3 font-sans text-sm font-medium">
              <div className="relative flex items-center">
                <Search className="absolute left-3.5 size-4 text-[#786557] pointer-events-none" />
                <input
                  type="text"
                  placeholder="Search cakes, brownies, pastries..."
                  className="w-full h-10 pl-10 pr-4 rounded-full bg-white border border-[rgba(69,52,41,0.14)] text-xs text-[#1C1C17] outline-none"
                />
              </div>

              <div className="flex items-center justify-between py-1">
                <span className="text-xs font-semibold text-[#244F32]">100% Eggless Only</span>
                <button
                  type="button"
                  role="switch"
                  aria-checked={isEgglessOnly}
                  onClick={() => setIsEgglessOnly(!isEgglessOnly)}
                  className={cn(
                    "relative inline-flex h-5 w-9 items-center rounded-full transition-colors cursor-pointer",
                    isEgglessOnly ? "bg-[#1E7E4E]" : "bg-[#E6E2DA]"
                  )}
                >
                  <span
                    className={cn(
                      "inline-block size-3.5 transform rounded-full bg-white transition-transform shadow-xs",
                      isEgglessOnly ? "translate-x-4.5" : "translate-x-1"
                    )}
                  />
                </button>
              </div>

              <div className="flex flex-col gap-1 border-t border-[rgba(69,52,41,0.08)] pt-2">
                {NAV_LINKS.map((link) => (
                  <Link
                    key={link.label}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="py-1.5 text-[#2A1E17] hover:text-[#971739]"
                  >
                    {link.label}
                  </Link>
                ))}
                <Link
                  href="/login"
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-1.5 text-[#3C6848] font-semibold flex items-center gap-1.5"
                >
                  <Navigation className="size-3.5" />
                  <span>Track Order</span>
                </Link>
              </div>

              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  setLocationModalOpen(true);
                }}
                className="flex items-center justify-between p-3 rounded-xl bg-[rgba(69,52,41,0.04)] border border-[rgba(69,52,41,0.1)] text-[#1C1C17] text-left cursor-pointer"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <MapPin className="size-4 text-[#971739] shrink-0" />
                  <div className="flex flex-col min-w-0">
                    <span className="text-[10px] uppercase font-bold tracking-wider text-[#584143]">
                      Delivering To
                    </span>
                    <span className="font-semibold text-xs text-[#1C1C17] truncate">
                      {currentHub.city} — {currentHub.name}
                    </span>
                  </div>
                </div>
                <span className="text-xs font-semibold text-[#971739] shrink-0">Change</span>
              </button>

              <div className="pt-2 border-t border-[rgba(69,52,41,0.08)]">
                <Link href="/login" onClick={() => setMobileMenuOpen(false)} className="block">
                  <Button variant="outline" size="sm" className="w-full">
                    Sign In
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
