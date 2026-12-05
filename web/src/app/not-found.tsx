"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import {
  Compass,
  Search,
  ArrowRight,
  Plane,
  Clock,
  TrendingDown,
  Sparkles,
  MapPin,
  Calendar,
  Bell,
  ShieldCheck,
  HelpCircle,
  Briefcase,
  Layers,
  Radio,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";

const TRENDING_DEALS = [
  {
    id: "deal-1",
    from: "New Delhi",
    fromCode: "DEL",
    to: "Mumbai",
    toCode: "BOM",
    airline: "IndiGo",
    duration: "2h 10m",
    stops: "Direct",
    price: 3499,
    tag: "⚡ LOWEST FARE",
    tagVariant: "default" as const,
    href: "/flights?from=DEL&to=BOM&direct=true",
  },
  {
    id: "deal-2",
    from: "Mumbai",
    fromCode: "BOM",
    to: "Goa",
    toCode: "GOI",
    airline: "IndiGo",
    duration: "1h 15m",
    stops: "Direct",
    price: 2899,
    tag: "🔥 POPULAR",
    tagVariant: "default" as const,
    href: "/flights?from=BOM&to=GOI",
  },
  {
    id: "deal-3",
    from: "Bengaluru",
    fromCode: "BLR",
    to: "New Delhi",
    toCode: "DEL",
    airline: "Air India",
    duration: "2h 45m",
    stops: "Direct",
    price: 4199,
    tag: "🌱 ECO-CHOICE",
    tagVariant: "outline" as const,
    href: "/flights?from=BLR&to=DEL",
  },
  {
    id: "deal-4",
    from: "New Delhi",
    fromCode: "DEL",
    to: "Dubai",
    toCode: "DXB",
    airline: "Emirates",
    duration: "3h 50m",
    stops: "Direct",
    price: 16499,
    tag: "🏖️ GULF GETAWAY",
    tagVariant: "secondary" as const,
    href: "/flights?from=DEL&to=DXB",
  },
];

const POPULAR_ROUTES = [
  { label: "Delhi → Mumbai", href: "/routes/delhi-to-mumbai" },
  { label: "Mumbai → Goa", href: "/routes/mumbai-to-goa" },
  { label: "Delhi → Bengaluru", href: "/routes/delhi-to-bengaluru" },
  { label: "Delhi → Dubai", href: "/routes/delhi-to-dubai" },
  { label: "Chennai → Singapore", href: "/routes/chennai-to-singapore" },
];

const DIRECTORY_CATEGORIES = [
  {
    title: "Flight Discovery",
    icon: Plane,
    links: [
      { label: "Explore Everywhere", href: "/explore" },
      { label: "Popular Hub Routes", href: "/routes/LON-to-NYC" },
      { label: "Departure City Boards", href: "/flights/from/LON" },
    ],
  },
  {
    title: "Price Intelligence",
    icon: TrendingDown,
    links: [
      { label: "30-Day Flexible Calendar", href: "/explore" },
      { label: "Route Price Trends", href: "/routes/LON-to-DXB" },
      { label: "Price Drop Alerts", href: "/price-alerts" },
    ],
  },
  {
    title: "Trip Management",
    icon: Briefcase,
    links: [
      { label: "Active & Past Trips", href: "/trips" },
      { label: "Saved Flight Comparison", href: "/saved" },
      { label: "Traveler Profiles & Passports", href: "/account/travelers" },
      { label: "Frequent Flyer Loyalty Cards", href: "/account/loyalty" },
    ],
  },
  {
    title: "Aviation Support",
    icon: ShieldCheck,
    links: [
      { label: "Support & FAQs", href: "/faq" },
      { label: "About Open Travel Data", href: "/about" },
      { label: "Privacy & Encryption Standards", href: "/privacy" },
      { label: "Terms of Service", href: "/terms" },
    ],
  },
];

export default function NotFound() {
  const router = useRouter();
  const containerRef = React.useRef<HTMLDivElement>(null);
  const radarBeamRef = React.useRef<SVGGElement>(null);

  const [originInput, setOriginInput] = React.useState("New Delhi (DEL)");
  const [destInput, setDestInput] = React.useState("");

  useGSAP(
    () => {
      // Radar Beam Infinite Sweep
      if (radarBeamRef.current) {
        gsap.to(radarBeamRef.current, {
          rotation: 360,
          duration: 4,
          ease: "none",
          repeat: -1,
          transformOrigin: "center center",
        });
      }

      // Radar Pulse Rings
      gsap.to(".radar-pulse-ring", {
        scale: 1.6,
        opacity: 0,
        duration: 2.2,
        repeat: -1,
        stagger: 0.7,
        ease: "power2.out",
      });

      // Anomaly Stagger In
      gsap.from(
        [
          ".not-found-header",
          ".not-found-search",
          ".not-found-chips",
          ".not-found-deals",
          ".not-found-directory",
        ],
        {
          y: 20,
          opacity: 0,
          duration: 0.6,
          stagger: 0.08,
          ease: "power3.out",
          clearProps: "all",
        }
      );
    },
    { scope: containerRef }
  );

  const handleMiniSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (destInput.trim()) {
      router.push(`/flights?from=${encodeURIComponent(originInput)}&to=${encodeURIComponent(destInput)}`);
    } else {
      router.push("/flights");
    }
  };

  return (
    <div
      ref={containerRef}
      className="min-h-screen bg-background text-foreground py-12 px-4 sm:px-6 lg:px-8 space-y-12 max-w-6xl mx-auto"
    >
      {/* 🛰️ Radar Anomaly Hero Section */}
      <section className="not-found-header text-center space-y-6 pt-4">
        {/* Aviation Radar Sweep HUD */}
        <div className="relative size-36 sm:size-44 mx-auto flex items-center justify-center">
          {/* Concentric Pulse Rings */}
          <div className="radar-pulse-ring absolute inset-0 rounded-full border border-primary/30 pointer-events-none" />
          <div className="radar-pulse-ring absolute inset-4 rounded-full border border-primary/20 pointer-events-none" />

          {/* SVG Radar Display */}
          <svg
            className="size-full overflow-visible drop-shadow-md"
            viewBox="0 0 160 160"
          >
            {/* Outer Ring & Grid Coordinates */}
            <circle
              cx="80"
              cy="80"
              r="74"
              fill="none"
              stroke="currentColor"
              className="text-border"
              strokeWidth="2"
            />
            <circle
              cx="80"
              cy="80"
              r="52"
              fill="none"
              stroke="currentColor"
              className="text-border/60"
              strokeWidth="1"
              strokeDasharray="4 3"
            />
            <circle
              cx="80"
              cy="80"
              r="30"
              fill="none"
              stroke="currentColor"
              className="text-border/40"
              strokeWidth="1"
            />
            {/* Crosshairs */}
            <line
              x1="6"
              y1="80"
              x2="154"
              y2="80"
              stroke="currentColor"
              className="text-border/40"
              strokeWidth="1"
            />
            <line
              x1="80"
              y1="6"
              x2="80"
              y2="154"
              stroke="currentColor"
              className="text-border/40"
              strokeWidth="1"
            />

            {/* Rotating Radar Sweep Beam */}
            <g ref={radarBeamRef}>
              <defs>
                <linearGradient
                  id="radarBeamGrad"
                  x1="0%"
                  y1="0%"
                  x2="100%"
                  y2="100%"
                >
                  <stop offset="0%" stopColor="var(--primary)" stopOpacity="0.6" />
                  <stop offset="100%" stopColor="var(--primary)" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path
                d="M 80 80 L 154 80 A 74 74 0 0 0 132.3 27.7 Z"
                fill="url(#radarBeamGrad)"
              />
              <line
                x1="80"
                y1="80"
                x2="154"
                y2="80"
                stroke="var(--primary)"
                strokeWidth="2"
              />
            </g>

            {/* Pulsing Aircraft Blip */}
            <circle
              cx="115"
              cy="55"
              r="4"
              className="fill-destructive animate-ping"
            />
            <circle cx="115" cy="55" r="3.5" className="fill-destructive" />
          </svg>

          {/* Center Compass / Plane Icon */}
          <div className="absolute size-10 rounded-full bg-card/90 backdrop-blur-md border border-border flex items-center justify-center shadow-xs">
            <Compass className="size-5 text-primary animate-spin" style={{ animationDuration: "12s" }} />
          </div>
        </div>

        {/* Text Headers */}
        <div className="space-y-2 max-w-xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-destructive/10 border border-destructive/20 text-destructive text-xs font-mono font-bold tracking-wider uppercase">
            <Radio className="size-3.5 animate-pulse" />
            <span>TRANSPONDER 404 // WAYPOINT OUT OF RANGE</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-heading text-foreground tracking-tight">
            Flight Path Not Found
          </h1>

          <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
            The page or route you are navigating to does not exist in our flight
            telemetry database. Let&apos;s re-route you to your destination.
          </p>

          <div className="pt-1 text-[11px] font-mono text-muted-foreground/80 flex items-center justify-center gap-3">
            <span>LAT 51.5074° N</span>
            <span>•</span>
            <span>LON 0.1278° W</span>
            <span>•</span>
            <span>ALT 36,000 FT</span>
            <span>•</span>
            <span className="text-eco-green font-bold">RADAR ACTIVE</span>
          </div>
        </div>
      </section>

      {/* 🧭 Quick Route Dispatcher / Mini Search Console */}
      <section className="not-found-search max-w-2xl mx-auto bg-card rounded-2xl border border-border p-4 sm:p-5 shadow-sm space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Search className="size-4 text-primary" />
            <span className="text-xs font-bold font-heading text-foreground uppercase tracking-wider">
              Re-route Flight Search
            </span>
          </div>
          <span className="text-[11px] text-muted-foreground">Instant Live Aggregation</span>
        </div>

        <form onSubmit={handleMiniSearch} className="flex flex-col sm:flex-row items-center gap-2.5">
          <div className="relative w-full sm:w-1/2">
            <MapPin className="absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
            <Input
              value={originInput}
              onChange={(e) => setOriginInput(e.target.value)}
              placeholder="Origin airport"
              className="pl-9.5 h-11 rounded-xl bg-background text-xs font-semibold"
            />
          </div>

          <div className="relative w-full sm:w-1/2">
            <Plane className="absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
            <Input
              value={destInput}
              onChange={(e) => setDestInput(e.target.value)}
              placeholder="Where to? (e.g. Paris, Tokyo)"
              className="pl-9.5 h-11 rounded-xl bg-background text-xs font-semibold"
            />
          </div>

          <Button
            type="submit"
            className="w-full sm:w-auto h-11 px-6 rounded-xl font-bold shadow-xs min-h-[44px] shrink-0"
          >
            <span>Scan Flights</span>
            <ArrowRight className="size-4 ml-1.5" />
          </Button>
        </form>
      </section>

      {/* 🏷️ Popular Route Chips */}
      <section className="not-found-chips text-center space-y-2.5">
        <p className="text-xs font-semibold text-muted-foreground">
          Trending Nonstop Flight Routes
        </p>
        <div className="flex flex-wrap items-center justify-center gap-2">
          {POPULAR_ROUTES.map((route) => (
            <Link
              key={route.label}
              href={route.href}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-card border border-border text-xs font-medium text-foreground hover:border-primary/50 hover:text-primary hover:bg-primary/5 transition-all shadow-2xs"
            >
              <span>{route.label}</span>
              <ArrowRight className="size-3 opacity-60" />
            </Link>
          ))}
        </div>
      </section>

      {/* ✈️ Suggested Trending Flight Deals */}
      <section className="not-found-deals space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sparkles className="size-4 text-deal" />
            <h2 className="text-lg sm:text-xl font-extrabold font-heading text-foreground">
              Trending Flight Deals Today
            </h2>
          </div>
          <Link
            href="/explore"
            className="text-xs font-bold text-primary hover:underline flex items-center gap-1"
          >
            <span>Explore All Fares</span>
            <ArrowRight className="size-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {TRENDING_DEALS.map((deal) => (
            <Link
              key={deal.id}
              href={deal.href}
              className="group p-4 rounded-2xl bg-card border border-border hover:border-primary/40 hover:shadow-md transition-all space-y-3 flex flex-col justify-between"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Badge variant={deal.tagVariant} className="text-[10px] font-bold">
                    {deal.tag}
                  </Badge>
                  <span className="text-[11px] font-mono text-muted-foreground">
                    {deal.stops}
                  </span>
                </div>

                <div>
                  <div className="flex items-center gap-1.5 text-sm font-bold font-heading text-foreground group-hover:text-primary transition-colors">
                    <span>{deal.from}</span>
                    <span className="text-muted-foreground text-xs">({deal.fromCode})</span>
                    <ArrowRight className="size-3 text-muted-foreground" />
                    <span>{deal.to}</span>
                    <span className="text-muted-foreground text-xs">({deal.toCode})</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground mt-0.5">
                    <span>{deal.airline}</span>
                    <span>•</span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="size-3" />
                      {deal.duration}
                    </span>
                  </div>
                </div>
              </div>

              <div className="pt-2 border-t border-border/60 flex items-center justify-between">
                <div>
                  <span className="text-[10px] text-muted-foreground block">From</span>
                  <span className="text-lg font-extrabold font-mono text-primary tabular-nums">
                    ${deal.price}
                  </span>
                </div>

                <div className="size-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center group-hover:bg-primary group-hover:text-primary-foreground transition-all">
                  <ArrowRight className="size-4" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 🗺️ Curated Directory Matrix */}
      <section className="not-found-directory pt-4 border-t border-border/80 space-y-6">
        <div className="text-center space-y-1 max-w-md mx-auto">
          <h3 className="text-base font-bold font-heading text-foreground">
            Shifa Travels Site Directory
          </h3>
          <p className="text-xs text-muted-foreground">
            Direct navigation coordinates to key flight discovery and trip management hubs.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {DIRECTORY_CATEGORIES.map((cat) => {
            const Icon = cat.icon;
            return (
              <div
                key={cat.title}
                className="p-4 rounded-2xl bg-card/60 border border-border/70 space-y-3"
              >
                <div className="flex items-center gap-2">
                  <div className="size-7 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
                    <Icon className="size-3.5" />
                  </div>
                  <h4 className="font-heading font-bold text-xs uppercase tracking-wider text-foreground">
                    {cat.title}
                  </h4>
                </div>

                <ul className="space-y-2">
                  {cat.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="text-xs text-muted-foreground hover:text-primary hover:underline flex items-center justify-between group"
                      >
                        <span>{link.label}</span>
                        <ArrowRight className="size-3 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-primary" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </section>

      {/* 🛡️ Telemetry Footer */}
      <footer className="pt-6 border-t border-border/60 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
        <div className="flex items-center gap-2">
          <div className="size-2 rounded-full bg-eco-green animate-pulse" />
          <span className="font-mono">TELEMETRY SYSTEM OPERATIONAL • 0 BOOKING FEES</span>
        </div>

        <div className="flex items-center gap-4">
          <Link href="/" className="hover:text-foreground transition-colors font-semibold">
            Flight Deck Home
          </Link>
          <Link href="/faq" className="hover:text-foreground transition-colors font-semibold">
            Support Desk
          </Link>
          <Link href="/privacy" className="hover:text-foreground transition-colors font-semibold">
            256-Bit Security
          </Link>
        </div>
      </footer>
    </div>
  );
}
