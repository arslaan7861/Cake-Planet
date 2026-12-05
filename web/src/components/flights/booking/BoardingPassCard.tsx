"use client";

import * as React from "react";
import { BookingResponse } from "@/features/checkout";
import {
  Plane,
  QrCode,
  Calendar,
  Clock,
  ShieldCheck,
  Download,
  Users,
  Check,
  Copy,
  FileText,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

interface BoardingPassCardProps {
  booking: BookingResponse;
}

export function BoardingPassCard({ booking }: BoardingPassCardProps) {
  const [copied, setCopied] = React.useState(false);
  const pnr = booking.pnr || booking.id.slice(0, 8).toUpperCase();

  const handleCopy = () => {
    navigator.clipboard.writeText(pnr);
    setCopied(true);
    toast.success(`Booking reference ${pnr} copied to clipboard!`);
    setTimeout(() => setCopied(false), 2000);
  };

  const passengers = booking.passengers || [];
  const leadPassenger = passengers[0]
    ? `${passengers[0].firstName} ${passengers[0].lastName}`
    : "Lead Passenger";

  const dateFormatted = new Date(booking.createdAt).toLocaleDateString(
    undefined,
    {
      weekday: "short",
      month: "short",
      day: "numeric",
      year: "numeric",
    }
  );

  return (
    <div className="bg-card rounded-3xl border border-border/80 shadow-lg overflow-hidden transition-shadow hover:shadow-xl">
      {/* Top Pass Header */}
      <div className="bg-gradient-to-r from-brand-navy via-slate-900 to-brand-navy text-white p-6 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="size-11 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 text-white flex items-center justify-center font-black font-heading text-base">
            AS
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-white/70">
                Official E-Ticket Boarding Pass
              </span>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-eco-green/20 text-eco-green border border-eco-green/30">
                Confirmed
              </span>
            </div>
            <h3 className="font-heading font-black text-lg text-white">
              Shifa Travels Flight Pass
            </h3>
          </div>
        </div>

        {/* PNR Reference Badge */}
        <div className="flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 px-3.5 py-1.5 rounded-xl">
          <span className="text-[11px] font-mono uppercase text-white/70">
            PNR:
          </span>
          <span className="text-sm font-mono font-black text-white tracking-widest tabular-nums">
            {pnr}
          </span>
          <button
            type="button"
            onClick={handleCopy}
            className="text-white/70 hover:text-white cursor-pointer p-0.5"
            title="Copy PNR"
          >
            {copied ? (
              <Check className="size-3.5 text-eco-green" />
            ) : (
              <Copy className="size-3.5" />
            )}
          </button>
        </div>
      </div>

      {/* Main Boarding Pass Body */}
      <div className="p-6 sm:p-8 space-y-6">
        {/* Flight Trajectory & Station Nodes */}
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
          <div className="sm:col-span-4 space-y-1 text-left">
            <span className="text-[11px] uppercase font-bold text-muted-foreground font-mono">
              Flight ID
            </span>
            <p className="font-heading font-black text-2xl text-foreground">
              {booking.flightId}
            </p>
            <p className="text-xs text-muted-foreground">
              Operator:{" "}
              <strong className="text-foreground">{booking.providerId}</strong>
            </p>
          </div>

          <div className="sm:col-span-4 flex flex-col items-center justify-center space-y-1">
            <div className="size-10 rounded-2xl bg-primary/10 text-primary flex items-center justify-center">
              <Plane className="size-5 rotate-45" />
            </div>
            <span className="text-[10px] font-bold text-eco-green uppercase font-mono">
              Direct Flight
            </span>
          </div>

          <div className="sm:col-span-4 space-y-1 sm:text-right">
            <span className="text-[11px] uppercase font-bold text-muted-foreground font-mono">
              Issue Date
            </span>
            <p className="font-mono font-bold text-sm text-foreground">
              {dateFormatted}
            </p>
            <p className="text-xs text-muted-foreground">
              Cabin:{" "}
              <strong className="text-foreground">Economy Standard</strong>
            </p>
          </div>
        </div>

        {/* Perforated Tear Notch Divider */}
        <div className="relative -mx-6 sm:-mx-8 my-4 flex items-center justify-between">
          <div className="size-6 rounded-full bg-background border-r border-border/80 -ml-3" />
          <div className="flex-1 border-t-2 border-dashed border-border/80 mx-2" />
          <div className="size-6 rounded-full bg-background border-l border-border/80 -mr-3" />
        </div>

        {/* Passenger & Baggage Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-2 text-xs">
          <div className="space-y-1">
            <span className="text-[10px] uppercase font-mono font-bold text-muted-foreground">
              Primary Passenger
            </span>
            <p className="font-bold text-foreground truncate">{leadPassenger}</p>
          </div>

          <div className="space-y-1">
            <span className="text-[10px] uppercase font-mono font-bold text-muted-foreground">
              Total Travelers
            </span>
            <p className="font-bold text-foreground">
              {passengers.length} {passengers.length === 1 ? "Adult" : "Adults"}
            </p>
          </div>

          <div className="space-y-1">
            <span className="text-[10px] uppercase font-mono font-bold text-muted-foreground">
              Seat Assignment
            </span>
            <p className="font-bold text-primary">
              {passengers[0]?.addOns?.seatPreference || "Standard (Auto)"}
            </p>
          </div>

          <div className="space-y-1">
            <span className="text-[10px] uppercase font-mono font-bold text-muted-foreground">
              Total Paid
            </span>
            <p className="font-mono font-black text-foreground tabular-nums">
              ${booking.price.total.toFixed(2)} {booking.price.currency}
            </p>
          </div>
        </div>

        {/* Simulated PDF-417 Boarding Barcode Vector */}
        <div className="pt-4 border-t border-border/60 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="h-10 w-full sm:w-64 bg-foreground/90 rounded flex items-center justify-center opacity-85">
              <div className="w-full h-full flex items-center justify-between px-2 overflow-hidden gap-1">
                {Array.from({ length: 32 }).map((_, i) => (
                  <div
                    key={i}
                    className="h-7 bg-background"
                    style={{
                      width: `${(i % 3) + 1}px`,
                      opacity: (i % 4) === 0 ? 0.4 : 0.9,
                    }}
                  />
                ))}
              </div>
            </div>
            <span className="text-[10px] font-mono text-muted-foreground block tracking-wider">
              {pnr} • ELECTRONIC FLIGHT COUPON 001
            </span>
          </div>

          <div className="size-16 rounded-2xl bg-muted/60 border border-border/80 flex items-center justify-center text-foreground shrink-0">
            <QrCode className="size-10 opacity-80" />
          </div>
        </div>
      </div>
    </div>
  );
}
