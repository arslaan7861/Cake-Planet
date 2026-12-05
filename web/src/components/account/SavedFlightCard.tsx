"use client";

import * as React from "react";
import Link from "next/link";
import { SavedFlightResponse } from "@/features/account";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  TrendingDown,
  TrendingUp,
  ArrowRight,
  Trash2,
  Plane,
  Calendar,
  Clock,
  Loader2,
} from "lucide-react";
import { formatPrice } from "@/lib/currency";

interface SavedFlightCardProps {
  flight: SavedFlightResponse;
  onRemove: (id: string) => void;
  isDeleting?: boolean;
}

export function SavedFlightCard({
  flight,
  onRemove,
  isDeleting,
}: SavedFlightCardProps) {
  const priceDiff = flight.currentPrice - flight.priceWhenSaved;
  const isCheaper = priceDiff < 0;
  const isMoreExpensive = priceDiff > 0;
  const percentChange =
    flight.priceWhenSaved > 0
      ? Math.round((Math.abs(priceDiff) / flight.priceWhenSaved) * 100)
      : 0;

  return (
    <div className="bg-card rounded-2xl border border-border/80 p-5 sm:p-6 space-y-4 shadow-xs hover:border-primary/40 transition-all duration-200 group">
      {/* Header Info */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border/80 pb-3.5">
        <div className="flex items-center gap-2">
          {isCheaper ? (
            <Badge
              variant="eco"
              className="gap-1.5 font-bold text-xs py-0.5 px-2.5 shadow-xs"
            >
              <TrendingDown className="size-3.5" />
              <span>
                {formatPrice(Math.abs(priceDiff))} price drop ({percentChange}%)
              </span>
            </Badge>
          ) : isMoreExpensive ? (
            <Badge
              variant="secondary"
              className="gap-1.5 font-bold text-xs py-0.5 px-2.5 text-muted-foreground"
            >
              <TrendingUp className="size-3.5 text-deal" />
              <span>+{formatPrice(priceDiff)} since saved</span>
            </Badge>
          ) : (
            <Badge variant="secondary" className="font-bold text-xs">
              Stable Fare
            </Badge>
          )}

          <span className="text-xs text-muted-foreground">
            <span className="font-semibold text-foreground">
              {flight.carrierName}
            </span>{" "}
            • {flight.isDirect ? "Direct" : "Connecting"} ({flight.duration})
          </span>
        </div>

        <Button
          variant="ghost"
          size="icon-xs"
          disabled={isDeleting}
          onClick={() => onRemove(flight.id)}
          title="Remove from saved watchlist"
          className="size-8 rounded-xl text-muted-foreground hover:text-destructive hover:bg-destructive/10 cursor-pointer transition-colors"
        >
          {isDeleting ? (
            <Loader2 className="size-3.5 animate-spin" />
          ) : (
            <Trash2 className="size-3.5" />
          )}
        </Button>
      </div>

      {/* Flight Route & Pricing Layout */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2">
            <div className="size-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0">
              <Plane className="size-4 rotate-45" />
            </div>
            <h4 className="font-heading font-extrabold text-lg sm:text-xl text-foreground">
              {flight.origin.cityName} ({flight.origin.iata}) →{" "}
              {flight.destination.cityName} ({flight.destination.iata})
            </h4>
          </div>

          <p className="text-xs text-muted-foreground flex items-center gap-2 ml-10">
            <span className="flex items-center gap-1">
              <Calendar className="size-3 text-primary" />
              {flight.departureDate}
            </span>
            <span>•</span>
            <span className="flex items-center gap-1">
              <Clock className="size-3 text-muted-foreground" />
              {flight.duration}
            </span>
          </p>
        </div>

        {/* Pricing & CTA */}
        <div className="flex items-center justify-between sm:justify-end gap-5 border-t sm:border-t-0 pt-3 sm:pt-0">
          <div className="text-left sm:text-right space-y-0.5">
            {isCheaper && (
              <span className="text-xs line-through text-muted-foreground font-mono">
                {formatPrice(flight.priceWhenSaved)}
              </span>
            )}
            <div className="flex items-baseline gap-1 sm:justify-end">
              <span className="text-[10px] uppercase font-bold text-muted-foreground">
                Fare
              </span>
              <p className="text-2xl sm:text-3xl font-black text-foreground font-mono leading-none tabular-nums">
                {formatPrice(flight.currentPrice)}
              </p>
            </div>
          </div>

          <Link
            href={`/flights?from=${flight.origin.iata}&to=${flight.destination.iata}&dept=${flight.departureDate}&adults=1&cabin=economy`}
          >
            <Button
              size="sm"
              className="font-bold gap-1.5 min-h-[40px] px-4 rounded-xl shadow-xs"
            >
              <span>View Deals</span>
              <ArrowRight className="size-3.5" />
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
