"use client";

import * as React from "react";
import { ShieldCheck, Cpu, Leaf, CheckCircle2, ArrowUpRight } from "lucide-react";
import { useGSAP } from "@gsap/react";
import { gsap, prefersReducedMotion, GSAP_EASING } from "@/lib/motion";

export function TrustBadges() {
  const containerRef = React.useRef<HTMLDivElement>(null);

  const pillars = [
    {
      icon: ShieldCheck,
      badge: "Zero Hidden Markups",
      title: "100% Guaranteed Price Parity",
      description:
        "What you see is exactly what you pay. All quoted airfares include mandatory government taxes, airport fees, and direct airline surcharges.",
      points: [
        "No booking or platform transaction fees",
        "Final fare locked on airline handoff",
        "Instant credit card fee transparency",
      ],
      colorAccent: "text-primary",
      bgAccent: "bg-primary/10",
    },
    {
      icon: Cpu,
      badge: "Multi-GDS Streaming",
      title: "Live Airline Intelligence Index",
      description:
        "Sub-second live aggregation connecting directly to global distribution systems (Amadeus, Sabre) and low-cost carrier APIs concurrently.",
      points: [
        "Real-time seat inventory checks",
        "Multi-city fare stitching",
        "Direct airline booking link integrity",
      ],
      colorAccent: "text-deal",
      bgAccent: "bg-deal/10",
    },
    {
      icon: Leaf,
      badge: "Carbon Quantified",
      title: "Eco-Route Emission Index",
      description:
        "Scientifically benchmarked flight emissions calculated against aircraft model, engine burn rates, and seating density to surface greener choices.",
      points: [
        "Up to 25% lower CO₂ flight tagging",
        "Aircraft model transparency (A350 / 787)",
        "Verified ICAO fuel burn benchmarks",
      ],
      colorAccent: "text-eco-green",
      bgAccent: "bg-eco-green/10",
    },
  ];

  useGSAP(
    () => {
      if (prefersReducedMotion() || !containerRef.current) return;

      const cards = containerRef.current.querySelectorAll(".gsap-trust-pillar");
      if (cards.length > 0) {
        gsap.fromTo(
          cards,
          { opacity: 0, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 0.55,
            stagger: 0.12,
            ease: GSAP_EASING.smooth,
            clearProps: "transform",
            scrollTrigger: {
              trigger: containerRef.current,
              start: "top 85%",
              once: true,
            },
          }
        );
      }
    },
    { scope: containerRef }
  );

  return (
    <section ref={containerRef} className="space-y-8">
      <div className="text-center max-w-2xl mx-auto space-y-2">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider">
          <ShieldCheck className="size-3.5" />
          <span>The Shifa Travels Difference</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight font-heading text-foreground">
          Built on Uncompromising Transparency
        </h2>
        <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
          How our high-speed flight engine protects your budget, your time, and the planet.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {pillars.map((p, i) => {
          const Icon = p.icon;
          return (
            <div
              key={i}
              className="gsap-trust-pillar relative flex flex-col justify-between p-6 sm:p-7 rounded-3xl bg-card border border-border/80 shadow-xs hover:shadow-md hover:border-primary/40 transition-all duration-300 space-y-6 group"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className={`size-12 rounded-2xl ${p.bgAccent} ${p.colorAccent} flex items-center justify-center shadow-xs`}>
                    <Icon className="size-6" />
                  </div>
                  <span className="text-[11px] font-bold font-mono px-2.5 py-1 rounded-full bg-muted text-muted-foreground border border-border/60">
                    {p.badge}
                  </span>
                </div>

                <div className="space-y-1.5">
                  <h3 className="font-heading font-extrabold text-lg text-foreground tracking-tight group-hover:text-primary transition-colors">
                    {p.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                    {p.description}
                  </p>
                </div>
              </div>

              {/* Verified Points */}
              <div className="border-t border-border/60 pt-4 space-y-2">
                {p.points.map((pt, idx) => (
                  <div key={idx} className="flex items-start gap-2 text-xs text-foreground/80">
                    <CheckCircle2 className="size-3.5 text-eco-green shrink-0 mt-0.5" />
                    <span>{pt}</span>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
