"use client";

import * as React from "react";
import { Bell, ArrowRight, ShieldCheck, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useGSAP } from "@gsap/react";
import { gsap, prefersReducedMotion, GSAP_EASING } from "@/lib/motion";

export function PriceAlertBanner() {
  const [email, setEmail] = React.useState("");
  const [isSubscribed, setIsSubscribed] = React.useState(false);
  const containerRef = React.useRef<HTMLDivElement>(null);
  const bellIconRef = React.useRef<SVGSVGElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion() || !containerRef.current) return;

      gsap.fromTo(
        containerRef.current,
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: GSAP_EASING.smooth,
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 85%",
            once: true,
          },
        }
      );
    },
    { scope: containerRef }
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    // Trigger bell ring animation
    if (bellIconRef.current && !prefersReducedMotion()) {
      gsap.fromTo(
        bellIconRef.current,
        { rotate: -15 },
        {
          rotate: 0,
          duration: 0.5,
          ease: "elastic.out(1.5, 0.3)",
        }
      );
    }

    setIsSubscribed(true);
  };

  return (
    <section
      ref={containerRef}
      className="relative overflow-hidden rounded-3xl bg-brand-navy text-white p-6 sm:p-10 lg:p-12 border border-white/10 shadow-2xl"
    >
      {/* Background Decorative Mesh Blobs */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 size-80 rounded-full bg-primary/25 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 -mb-20 size-72 rounded-full bg-eco-green/20 blur-3xl pointer-events-none" />

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Text Content */}
        <div className="lg:col-span-7 space-y-3.5">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 border border-white/15 text-xs font-semibold text-white/90">
            <Bell ref={bellIconRef} className="size-3.5 text-primary" />
            <span>Smart Fare Intelligence</span>
          </div>

          <h3 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold font-heading tracking-tight leading-tight text-white">
            Never miss a sudden price drop. <br className="hidden sm:inline" />
            <span className="text-primary">Track your route live.</span>
          </h3>

          <p className="text-sm sm:text-base text-white/75 max-w-xl leading-relaxed">
            Our automated crawlers monitor thousands of airline tariff updates every hour. Set a price alert and get notified the instant airfares drop.
          </p>

          <div className="flex items-center gap-4 text-xs text-white/70 pt-1">
            <div className="flex items-center gap-1.5">
              <ShieldCheck className="size-4 text-eco-green" />
              <span>Zero spam guaranteed</span>
            </div>
            <span>•</span>
            <span>1-click instant unsubscribe</span>
          </div>
        </div>

        {/* Input Form Box */}
        <div className="lg:col-span-5 bg-white/10 backdrop-blur-md p-5 sm:p-6 rounded-2xl border border-white/15 shadow-xl">
          {isSubscribed ? (
            <div className="text-center py-6 space-y-2">
              <div className="size-12 rounded-full bg-eco-green/20 text-eco-green flex items-center justify-center mx-auto">
                <Check className="size-6" />
              </div>
              <h4 className="font-heading font-bold text-lg text-white">
                Price alert activated!
              </h4>
              <p className="text-xs text-white/75">
                We will email you at <span className="font-semibold text-white font-mono">{email}</span> as soon as airfares dip below the average benchmark.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-3">
              <div className="space-y-1">
                <label
                  htmlFor="alert-email"
                  className="block text-xs font-bold uppercase tracking-wider text-white/90"
                >
                  Your Email Address
                </label>
                <input
                  id="alert-email"
                  type="email"
                  required
                  placeholder="traveler@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-card text-foreground placeholder:text-muted-foreground/60 border border-border/80 focus:outline-none focus:ring-2 focus:ring-primary text-sm font-semibold min-h-[44px]"
                />
              </div>

              <Button
                type="submit"
                size="lg"
                className="w-full min-h-[44px] font-bold gap-2 text-sm sm:text-base rounded-xl cursor-pointer shadow-md"
              >
                <span>Activate Free Price Alerts</span>
                <ArrowRight className="size-4" />
              </Button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
