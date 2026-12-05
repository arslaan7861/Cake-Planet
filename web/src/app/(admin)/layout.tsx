"use client";

import React from "react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen bg-[#FDF9F1] text-[#2A1E17]">
      {/* Admin Sidebar */}
      <aside className="w-64 border-r border-[rgba(69,52,41,0.08)] bg-[#F8F4EC] p-6 flex flex-col justify-between hidden md:flex">
        <div className="flex flex-col gap-8">
          <div>
            <Link href="/" className="font-serif text-2xl font-bold text-[#971739]">
              Cake Planet
            </Link>
            <p className="text-[10px] font-bold uppercase tracking-[0.08em] text-[#786557] mt-0.5">
              Kitchen &amp; Dispatch Admin
            </p>
          </div>

          <nav className="flex flex-col gap-2 font-sans text-sm font-semibold">
            <Link href="/admin" className="rounded-full bg-white px-4 py-2.5 text-[#2A1E17] shadow-sm">
              Kitchen Order Queue
            </Link>
            <Link href="/ui-ref" className="rounded-full px-4 py-2.5 text-[#786557] hover:bg-[#F2ECE1] transition-colors">
              Design System
            </Link>
            <Link href="/vitrine" className="rounded-full px-4 py-2.5 text-[#786557] hover:bg-[#F2ECE1] transition-colors">
              Cake Menu
            </Link>
          </nav>
        </div>

        <div className="flex flex-col gap-3 border-t border-[rgba(69,52,41,0.08)] pt-6">
          <div className="flex items-center justify-between">
            <span className="text-xs text-[#786557]">Kitchen: Bandra Main</span>
            <span className="size-2 rounded-full bg-emerald-500" />
          </div>
          <Link href="/">
            <Button variant="outline" size="sm" className="w-full">
              Back to Store
            </Button>
          </Link>
        </div>
      </aside>

      {/* Main Content Pane */}
      <div className="flex-1 flex flex-col">
        <header className="flex h-16 items-center justify-between border-b border-[rgba(69,52,41,0.08)] bg-[#FDFBF7] px-6">
          <div className="flex items-center gap-3">
            <span className="font-serif text-lg font-medium text-[#2A1E17]">
              Kitchen &amp; Delivery Dispatch
            </span>
            <Badge variant="fulfillment">Chilled Delivery Active (4°C)</Badge>
          </div>
          <Link href="/" className="md:hidden">
            <Button variant="outline" size="xs">Exit</Button>
          </Link>
        </header>
        <main className="flex-1 p-6">{children}</main>
      </div>
    </div>
  );
}
