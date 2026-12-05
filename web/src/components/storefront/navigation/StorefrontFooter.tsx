"use client";

import React from "react";
import Link from "next/link";
import {
  Store,
  Plane,
  FileText,
  Clock,
  Gift,
  UtensilsCrossed,
  Mail,
} from "lucide-react";
import { Button } from "@/components/ui/button";

export function StorefrontFooter() {
  return (
    <footer className="w-full bg-[#F7F3EB] text-[#1C1C17] border-t border-[rgba(69,52,41,0.08)] mt-16 font-sans">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-12 pt-12 sm:pt-16 pb-10 sm:pb-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10 mb-10 sm:mb-12">
          {/* Column 1: Brand & Newsletter */}
          <div className="space-y-4">
            <div className="flex flex-col">
              <span className="font-serif text-2xl font-bold tracking-tight text-[#971739]">
                Cake Planet
              </span>
              <span className="text-[10px] uppercase font-bold tracking-widest text-[#584143]">
                FRESH BAKERY &amp; GIFTING
              </span>
            </div>
            <p className="text-xs text-[#786557] leading-relaxed max-w-sm">
              Freshly baked custom cakes, pastries, and gift boxes delivered chilled to your door across major cities.
            </p>

            <div className="pt-2">
              <span className="text-xs font-bold uppercase tracking-wider text-[#1C1C17] block mb-2">
                Get Offers &amp; New Flavors
              </span>
              <div className="flex flex-col sm:flex-row gap-2 max-w-sm">
                <input
                  type="email"
                  placeholder="Enter your email address..."
                  className="flex-1 min-w-0 h-11 px-4 rounded-full bg-white border border-[rgba(69,52,41,0.14)] text-xs text-[#1C1C17] placeholder:text-[#786557]/60 focus:outline-none focus:ring-2 focus:ring-[#B8324F]/20 focus:border-[#B8324F] transition-all"
                />
                <Button variant="default" size="sm" className="h-11 px-5 shrink-0">
                  Subscribe
                </Button>
              </div>
            </div>
          </div>

          {/* Column 2: Our Kitchens */}
          <div>
            <span className="font-serif text-lg font-medium text-[#1C1C17] block mb-4">
              Our Kitchens
            </span>
            <ul className="space-y-2.5 text-xs text-[#584143]">
              <li className="flex items-center gap-2">
                <Store className="size-4 text-[#971739] shrink-0" />
                <span>Mumbai Main Kitchen (Bandra West)</span>
              </li>
              <li className="flex items-center gap-2">
                <Store className="size-4 text-[#971739] shrink-0" />
                <span>Delhi NCR Kitchen (Mehrauli)</span>
              </li>
              <li className="flex items-center gap-2">
                <Store className="size-4 text-[#971739] shrink-0" />
                <span>Bengaluru Kitchen (Indiranagar)</span>
              </li>
              <li className="flex items-center gap-2">
                <Plane className="size-4 text-[#4A607A] shrink-0" />
                <span>Dubai Delivery Hub (DIFC)</span>
              </li>
              <li className="flex items-center gap-2">
                <Plane className="size-4 text-[#4A607A] shrink-0" />
                <span>London Partner Bakery (Mayfair)</span>
              </li>
            </ul>
          </div>

          {/* Column 3: Quality Promise */}
          <div>
            <span className="font-serif text-lg font-medium text-[#1C1C17] block mb-4">
              Our Quality Promise
            </span>
            <ul className="space-y-2.5 text-xs text-[#584143]">
              <li className="flex items-center gap-2">
                <span className="size-2 rounded-full bg-[#1E7E4E] shrink-0" />
                <span>Separate 100% Eggless Kitchen</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="size-2 rounded-full bg-[#B5882D] shrink-0" />
                <span>Pure Belgian Dark &amp; Milk Chocolate</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="size-2 rounded-full bg-[#4A607A] shrink-0" />
                <span>Chilled Delivery (2°C–4°C)</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="size-2 rounded-full bg-[#971739] shrink-0" />
                <span>No Artificial Preservatives or Premixes</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="size-2 rounded-full bg-[#3C6848] shrink-0" />
                <span>Gluten-Free Pastry Options</span>
              </li>
            </ul>
          </div>

          {/* Column 4: Help & Support */}
          <div>
            <span className="font-serif text-lg font-medium text-[#1C1C17] block mb-4">
              Help &amp; Support
            </span>
            <ul className="space-y-2.5 text-xs text-[#584143]">
              <li className="flex items-center gap-2">
                <FileText className="size-4 text-[#971739] shrink-0" />
                <Link href="/vitrine" className="hover:text-[#971739] transition-colors">
                  Cake Message Guide
                </Link>
              </li>
              <li className="flex items-center gap-2">
                <Clock className="size-4 text-[#971739] shrink-0" />
                <Link href="/vitrine" className="hover:text-[#971739] transition-colors">
                  Midnight Surprise Delivery
                </Link>
              </li>
              <li className="flex items-center gap-2">
                <Gift className="size-4 text-[#971739] shrink-0" />
                <Link href="/vitrine" className="hover:text-[#971739] transition-colors">
                  Corporate Gift Boxes
                </Link>
              </li>
              <li className="flex items-center gap-2">
                <UtensilsCrossed className="size-4 text-[#971739] shrink-0" />
                <Link href="/vitrine" className="hover:text-[#971739] transition-colors">
                  Cake Care &amp; Storage Tips
                </Link>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="size-4 text-[#971739] shrink-0" />
                <a href="mailto:help@cakeplanet.com" className="font-semibold text-[#971739] hover:underline">
                  help@cakeplanet.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal Hairline Strip */}
        <div className="pt-6 border-t border-[rgba(69,52,41,0.08)] flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left text-xs text-[#786557]">
          <p>© 2026 Cake Planet. All rights reserved.</p>
          <div className="flex flex-wrap items-center justify-center md:justify-end gap-4 sm:gap-6">
            <Link href="/vitrine" className="hover:text-[#971739] transition-colors">
              Terms of Service
            </Link>
            <Link href="/vitrine" className="hover:text-[#971739] transition-colors">
              Delivery Policy
            </Link>
            <Link href="/vitrine" className="hover:text-[#971739] transition-colors">
              Privacy Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
