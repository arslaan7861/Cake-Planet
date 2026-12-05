import Link from "next/link";
import { Compass, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export function ExploreBanner() {
  return (
    <section className="relative overflow-hidden rounded-3xl bg-brand-navy text-brand-navy-foreground p-6 sm:p-10 border border-white/10 shadow-xl">
      {/* Decorative Blur Spheres */}
      <div className="absolute top-0 right-0 -mr-16 -mt-16 size-80 rounded-full bg-primary/25 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/3 -mb-16 size-64 rounded-full bg-eco-green/20 blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-2xl space-y-4">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 border border-white/15 text-xs font-semibold text-white/90">
          <Compass className="size-3.5 text-primary" />
          <span>Flexible on where you travel?</span>
        </div>

        <h3 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold font-heading tracking-tight leading-tight text-white">
          Explore the cheapest flights to <span className="text-primary">Everywhere</span>
        </h3>

        <p className="text-sm sm:text-base text-white/75 leading-relaxed">
          Not sure where to fly next? Discover budget-friendly worldwide destinations ranked in real-time by the lowest available fares.
        </p>

        <div className="pt-2">
          <Link href="/explore">
            <Button size="lg" className="min-h-[44px] font-bold gap-2 shadow-lg rounded-xl text-sm sm:text-base px-6">
              Search Everywhere
              <ArrowRight className="size-4" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
