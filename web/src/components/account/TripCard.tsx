"use client";

import * as React from "react";
import Link from "next/link";
import { BookingResponse } from "@/features/checkout";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Plane,
  Calendar,
  Copy,
  Check,
  ExternalLink,
  Download,
  Users,
  Clock,
  ShieldCheck,
} from "lucide-react";
import { toast } from "sonner";
import { useGSAP } from "@gsap/react";
import { gsap, prefersReducedMotion, GSAP_EASING } from "@/lib/motion";

interface TripCardProps {
  booking: BookingResponse;
}

export function TripCard({ booking }: TripCardProps) {
  const [copied, setCopied] = React.useState(false);
  const cardRef = React.useRef<HTMLDivElement>(null);
  const copyBtnRef = React.useRef<HTMLButtonElement>(null);

  const isConfirmed = booking.status === "CONFIRMED";
  const isPending = booking.status === "PAYMENT_PENDING";
  const isCancelled = booking.status === "CANCELLED";

  const dateFormatted = new Date(booking.createdAt).toLocaleDateString(
    undefined,
    {
      weekday: "short",
      month: "short",
      day: "numeric",
      year: "numeric",
    }
  );

  const passengerCount = booking.passengers?.length || 1;
  const passengerNames =
    booking.passengers && booking.passengers.length > 0
      ? booking.passengers.map((p) => `${p.firstName} ${p.lastName}`).join(", ")
      : "Lead Passenger";

  const bookingRef = booking.pnr || booking.id.slice(0, 8).toUpperCase();

  const handleCopyRef = () => {
    navigator.clipboard.writeText(bookingRef);
    setCopied(true);
    toast.success(`Booking reference ${bookingRef} copied to clipboard!`);

    if (!prefersReducedMotion() && copyBtnRef.current) {
      gsap.fromTo(
        copyBtnRef.current,
        { scale: 0.85 },
        { scale: 1, duration: 0.3, ease: GSAP_EASING.bounce }
      );
    }

    setTimeout(() => {
      setCopied(false);
    }, 2000);
  };

  const handleDownloadTicket = () => {
    toast.success("E-Ticket receipt generated and ready for download.", {
      description: `PNR: ${bookingRef} • ${booking.providerId}`,
    });
  };

  return (
    <div
      ref={cardRef}
      className="bg-card rounded-2xl border border-border/80 p-5 sm:p-6 space-y-5 shadow-xs hover:border-primary/40 transition-all duration-200 group"
    >
      {/* Header Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border/80 pb-4">
        <div className="flex items-center gap-2.5">
          <Badge
            variant={
              isConfirmed
                ? "eco"
                : isPending
                ? "deal"
                : isCancelled
                ? "destructive"
                : "secondary"
            }
            className="font-bold text-xs py-0.5 px-2.5"
          >
            {booking.status}
          </Badge>
          <span className="text-xs text-muted-foreground">
            Provider:{" "}
            <span className="font-semibold text-foreground font-heading">
              {booking.providerId}
            </span>
          </span>
        </div>

        {/* PNR Copy Badge */}
        <div className="flex items-center gap-2 bg-muted/60 border border-border/80 px-2.5 py-1 rounded-xl">
          <span className="text-[11px] font-mono font-bold text-muted-foreground uppercase tracking-wider">
            PNR:
          </span>
          <span className="text-xs font-mono font-black text-foreground tracking-wider tabular-nums">
            {bookingRef}
          </span>
          <Button
            ref={copyBtnRef}
            variant="ghost"
            size="icon-xs"
            onClick={handleCopyRef}
            title="Copy booking reference"
            className="size-5 rounded-md hover:bg-background/80 cursor-pointer"
          >
            {copied ? (
              <Check className="size-3 text-eco-green" />
            ) : (
              <Copy className="size-3 text-muted-foreground hover:text-foreground" />
            )}
          </Button>
        </div>
      </div>

      {/* Flight Route & Station Trajectory */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
        <div className="md:col-span-8 flex items-center gap-4">
          <div className="size-12 rounded-2xl bg-primary/10 border border-primary/20 text-primary flex items-center justify-center font-bold text-base shrink-0 shadow-xs">
            <Plane className="size-5 rotate-45" />
          </div>

          <div className="min-w-0 flex-1 space-y-1">
            <div className="flex items-center gap-2">
              <h4 className="font-heading font-extrabold text-lg sm:text-xl text-foreground truncate">
                Flight {booking.flightId}
              </h4>
              <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-eco-green bg-eco-green/10 px-2 py-0.5 rounded-full">
                <ShieldCheck className="size-3" /> Confirmed Seat
              </span>
            </div>

            <p className="text-xs text-muted-foreground flex items-center gap-1.5 truncate">
              <Users className="size-3.5 text-muted-foreground shrink-0" />
              <span>
                {passengerNames} ({passengerCount}{" "}
                {passengerCount === 1 ? "Traveler" : "Travelers"})
              </span>
            </p>
          </div>
        </div>

        {/* Pricing Column */}
        <div className="md:col-span-4 flex items-center md:flex-col md:items-end justify-between border-t md:border-t-0 md:border-l border-border/70 pt-3 md:pt-0 md:pl-5">
          <span className="text-[10px] uppercase font-bold text-muted-foreground tracking-wider">
            Total Fare
          </span>
          <p className="text-2xl sm:text-3xl font-black text-foreground font-mono leading-tight tabular-nums">
            ${booking.price.total.toFixed(2)}{" "}
            <span className="text-xs font-sans text-muted-foreground font-bold">
              {booking.price.currency}
            </span>
          </p>
        </div>
      </div>

      {/* Footer Ribbon & CTAs */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-3.5 border-t border-border/70 text-xs">
        <div className="flex items-center gap-4 text-muted-foreground">
          <span className="flex items-center gap-1.5">
            <Calendar className="size-3.5 text-primary" />
            Booked on {dateFormatted}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <Button
            size="sm"
            variant="outline"
            onClick={handleDownloadTicket}
            className="gap-1.5 font-semibold min-h-[38px] rounded-xl hover:bg-muted"
          >
            <Download className="size-3.5" />
            <span>E-Ticket</span>
          </Button>

          <Link href={`/trips/${booking.id}`}>
            <Button
              size="sm"
              className="font-bold gap-1.5 min-h-[38px] rounded-xl shadow-xs"
            >
              <span>View Itinerary</span>
              <ExternalLink className="size-3.5" />
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
