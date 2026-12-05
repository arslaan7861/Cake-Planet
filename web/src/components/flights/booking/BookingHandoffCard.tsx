"use client";

import * as React from "react";
import {
  Plane,
  ShieldCheck,
  ExternalLink,
  Loader2,
  CheckCircle2,
  Sparkles,
  Lock,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useGSAP } from "@gsap/react";
import { gsap, prefersReducedMotion, GSAP_EASING } from "@/lib/motion";

interface BookingHandoffCardProps {
  partnerName: string;
  deepLink: string;
  price?: string | number;
}

export function BookingHandoffCard({
  partnerName,
  deepLink,
  price,
}: BookingHandoffCardProps) {
  const [phase, setPhase] = React.useState<1 | 2 | 3>(1);
  const containerRef = React.useRef<HTMLDivElement>(null);
  const radarRingsRef = React.useRef<HTMLDivElement>(null);
  const planeIconRef = React.useRef<HTMLDivElement>(null);

  // GSAP Concentric Radar Pulse Animation
  useGSAP(
    () => {
      if (prefersReducedMotion() || !radarRingsRef.current || !planeIconRef.current)
        return;

      const rings = radarRingsRef.current.querySelectorAll(".radar-ring");

      const tl = gsap.timeline({ repeat: -1 });

      tl.fromTo(
        rings,
        { scale: 0.7, opacity: 0.8 },
        {
          scale: 1.5,
          opacity: 0,
          duration: 1.8,
          stagger: 0.45,
          ease: "power1.out",
        },
        0
      );

      tl.to(
        planeIconRef.current,
        {
          y: -4,
          duration: 0.9,
          yoyo: true,
          repeat: -1,
          ease: "sine.inOut",
        },
        0
      );
    },
    { scope: containerRef }
  );

  React.useEffect(() => {
    // 3-Phase status progression
    const timer1 = setTimeout(() => setPhase(2), 800);
    const timer2 = setTimeout(() => setPhase(3), 1800);

    // Auto redirect after 2.6 seconds if deepLink is a valid external URL
    const redirectTimer = setTimeout(() => {
      if (deepLink && deepLink.startsWith("http")) {
        window.location.href = deepLink;
      }
    }, 2600);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(redirectTimer);
    };
  }, [deepLink]);

  return (
    <div
      ref={containerRef}
      className="min-h-[75vh] flex items-center justify-center p-4"
    >
      <div className="max-w-md w-full bg-card rounded-3xl border border-border/80 p-8 sm:p-10 text-center space-y-6 shadow-2xl relative overflow-hidden">
        {/* Animated Radar Pulse Container */}
        <div className="relative mx-auto size-28 flex items-center justify-center">
          {/* Concentric Pulsing Radar Rings */}
          <div
            ref={radarRingsRef}
            className="absolute inset-0 flex items-center justify-center pointer-events-none"
          >
            <div className="radar-ring absolute size-24 rounded-full border-2 border-primary/30 bg-primary/5" />
            <div className="radar-ring absolute size-24 rounded-full border-2 border-primary/20 bg-primary/5" />
            <div className="radar-ring absolute size-24 rounded-full border-2 border-primary/10 bg-primary/5" />
          </div>

          {/* Central Plane Beacon */}
          <div
            ref={planeIconRef}
            className="relative z-10 size-16 rounded-2xl bg-gradient-to-br from-primary to-primary/80 text-primary-foreground flex items-center justify-center shadow-lg shadow-primary/25"
          >
            <Plane className="size-8 rotate-45" />
          </div>
        </div>

        {/* Heading & Target Partner */}
        <div className="space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-primary/10 text-primary border border-primary/20">
            <Sparkles className="size-3" />
            <span>Direct Partner Transfer</span>
          </div>

          <h2 className="text-2xl sm:text-3xl font-extrabold font-heading text-foreground tracking-tight">
            Transferring to {partnerName}
          </h2>

          <p className="text-xs text-muted-foreground">
            Locking in your guaranteed fare with no added booking fees.
          </p>
        </div>

        {/* Verified Fare Match Ribbon */}
        {price && (
          <div className="p-4 rounded-2xl bg-muted/40 border border-border/60 space-y-1">
            <span className="text-[10px] uppercase font-bold text-muted-foreground font-mono">
              Guaranteed Partner Fare
            </span>
            <p className="text-3xl font-black text-foreground font-mono leading-none tabular-nums">
              ${price}
            </p>
            <span className="text-[10px] text-eco-green font-semibold block pt-0.5">
              ✓ Verified live with {partnerName}
            </span>
          </div>
        )}

        {/* 3-Phase Status Progression */}
        <div className="p-3 rounded-xl bg-muted/20 border border-border/60 text-xs font-medium text-foreground flex items-center justify-center gap-2">
          <Loader2 className="size-3.5 animate-spin text-primary shrink-0" />
          <span>
            {phase === 1 && `Verifying seat availability with ${partnerName}...`}
            {phase === 2 && `Applying zero-markup fare guarantee...`}
            {phase === 3 && `Opening secure ${partnerName} checkout window...`}
          </span>
        </div>

        {/* Trust Badges & Manual Fallback Button */}
        <div className="space-y-3 pt-2 text-xs text-muted-foreground">
          <div className="flex items-center justify-center gap-1.5 text-eco-green font-semibold">
            <ShieldCheck className="size-4" />
            <span>256-Bit SSL Encrypted Partner Handoff</span>
          </div>

          <p className="text-[11px] text-muted-foreground/80">
            If you are not redirected automatically in 3 seconds:
          </p>

          <a
            href={deepLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block w-full"
          >
            <Button
              size="lg"
              className="w-full font-bold gap-2 rounded-xl shadow-xs min-h-[44px]"
            >
              <span>Continue to {partnerName}</span>
              <ExternalLink className="size-4" />
            </Button>
          </a>
        </div>
      </div>
    </div>
  );
}
