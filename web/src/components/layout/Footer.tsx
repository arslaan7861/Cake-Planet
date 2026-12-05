import Link from "next/link";
import { Plane, Globe } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-border/80 bg-card text-card-foreground mt-auto">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
        {/* Top Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {/* Explore */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Explore</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/flights" className="hover:text-primary transition-colors">Flights Search</Link>
              </li>
              <li>
                <Link href="/explore" className="hover:text-primary transition-colors">Explore Everywhere</Link>
              </li>
              <li>
                <Link href="/routes/delhi-to-mumbai" className="hover:text-primary transition-colors">Delhi to Mumbai</Link>
              </li>
              <li>
                <Link href="/routes/mumbai-to-goa" className="hover:text-primary transition-colors">Mumbai to Goa</Link>
              </li>
              <li>
                <Link href="/routes/delhi-to-dubai" className="hover:text-primary transition-colors">Delhi to Dubai</Link>
              </li>
            </ul>
          </div>

          {/* Account */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Your Hub</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/trips" className="hover:text-primary transition-colors">My Trips & Bookings</Link>
              </li>
              <li>
                <Link href="/saved" className="hover:text-primary transition-colors">Saved Flights</Link>
              </li>
              <li>
                <Link href="/price-alerts" className="hover:text-primary transition-colors">Price Drop Alerts</Link>
              </li>
              <li>
                <Link href="/account/travelers" className="hover:text-primary transition-colors">Saved Passengers</Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Company</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/about" className="hover:text-primary transition-colors">About Shifa Travels</Link>
              </li>
              <li>
                <Link href="/faq" className="hover:text-primary transition-colors">Help & FAQ</Link>
              </li>
              <li>
                <Link href="/privacy" className="hover:text-primary transition-colors">Privacy Policy</Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-primary transition-colors">Terms of Service</Link>
              </li>
            </ul>
          </div>

          {/* Value Props & Locale */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Preferences</h4>
            <div className="flex items-center gap-2 text-xs font-semibold text-muted-foreground p-2 rounded-lg bg-muted/50 border border-border/60">
              <Globe className="size-4 text-primary" />
              <span>English (IN) • INR (₹)</span>
            </div>
            <p className="text-xs text-muted-foreground">
              Shifa Travels compares hundreds of global airlines and travel agencies with zero hidden booking fees.
            </p>
          </div>
        </div>

        {/* Bottom Banner */}
        <div className="border-t border-border/80 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
          <div className="flex items-center gap-2">
            <Plane className="size-4 text-primary rotate-45" />
            <span className="font-semibold text-foreground">Shifa Travels</span>
            <span>• © {new Date().getFullYear()} All rights reserved.</span>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/privacy" className="hover:underline">Privacy</Link>
            <Link href="/terms" className="hover:underline">Terms</Link>
            <Link href="/faq" className="hover:underline">Security</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
