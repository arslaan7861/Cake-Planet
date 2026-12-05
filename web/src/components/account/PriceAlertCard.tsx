"use client";

import * as React from "react";
import Link from "next/link";
import { PriceAlertResponse } from "@/features/account";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Bell,
  BellOff,
  Trash2,
  ArrowRight,
  Plane,
  Sparkles,
  Loader2,
  CheckCircle2,
} from "lucide-react";
import { formatPrice } from "@/lib/currency";

interface PriceAlertCardProps {
  alert: PriceAlertResponse;
  onToggle: (id: string, currentActive: boolean) => void;
  onDelete: (id: string) => void;
  isMutating?: boolean;
}

export function PriceAlertCard({
  alert,
  onToggle,
  onDelete,
  isMutating,
}: PriceAlertCardProps) {
  const isTargetMet = alert.currentLowestPrice <= alert.targetPrice;
  const priceProgress = Math.min(
    100,
    Math.max(
      0,
      Math.round((alert.targetPrice / (alert.currentLowestPrice || 1)) * 100)
    )
  );

  return (
    <div className="bg-card rounded-2xl border border-border/80 p-5 sm:p-6 space-y-4 shadow-xs hover:border-primary/40 transition-all duration-200 group">
      {/* Header Info */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border/80 pb-3.5">
        <div className="flex items-center gap-2.5">
          <Badge
            variant={alert.isActive ? (isTargetMet ? "eco" : "default") : "secondary"}
            className="font-bold text-xs py-0.5 px-2.5"
          >
            {alert.isActive
              ? isTargetMet
                ? "Target Reached!"
                : "Active Tracker"
              : "Paused"}
          </Badge>

          <span className="text-xs text-muted-foreground flex items-center gap-1">
            <span className="font-semibold text-foreground">
              {alert.frequency === "INSTANT"
                ? "Instant Push Notifications"
                : "Daily Summary Digest"}
            </span>
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          <Button
            variant="ghost"
            size="icon-xs"
            disabled={isMutating}
            onClick={() => onToggle(alert.id, alert.isActive)}
            title={alert.isActive ? "Pause tracker" : "Activate tracker"}
            className="size-8 rounded-xl text-muted-foreground hover:text-foreground hover:bg-muted/60 cursor-pointer"
          >
            {alert.isActive ? (
              <Bell className="size-4 text-primary" />
            ) : (
              <BellOff className="size-4 text-muted-foreground" />
            )}
          </Button>

          <Button
            variant="ghost"
            size="icon-xs"
            disabled={isMutating}
            onClick={() => onDelete(alert.id)}
            title="Delete price tracker"
            className="size-8 rounded-xl text-muted-foreground hover:text-destructive hover:bg-destructive/10 cursor-pointer transition-colors"
          >
            <Trash2 className="size-4" />
          </Button>
        </div>
      </div>

      {/* Route & Target Meter */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-2 flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <div className="size-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0">
              <Plane className="size-4 rotate-45" />
            </div>
            <h4 className="font-heading font-extrabold text-lg sm:text-xl text-foreground truncate">
              {alert.origin.cityName} ({alert.origin.iata}) →{" "}
              {alert.destination.cityName} ({alert.destination.iata})
            </h4>
          </div>

          <p className="text-xs text-muted-foreground ml-10">
            Alert threshold: Round-trip fares drop below{" "}
            <strong className="text-foreground font-mono font-bold">
              {formatPrice(alert.targetPrice)}
            </strong>
          </p>

          {/* Price Proximity Bar */}
          <div className="ml-10 max-w-md space-y-1">
            <div className="flex justify-between text-[11px] text-muted-foreground font-mono">
              <span>Current lowest: {formatPrice(alert.currentLowestPrice)}</span>
              <span>Target: {formatPrice(alert.targetPrice)}</span>
            </div>
            <div className="h-2 w-full rounded-full bg-muted overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-500 ${
                  isTargetMet ? "bg-eco-green" : "bg-primary"
                }`}
                style={{
                  width: `${Math.min(
                    100,
                    (alert.targetPrice / (alert.currentLowestPrice || 1)) * 100
                  )}%`,
                }}
              />
            </div>
          </div>
        </div>

        {/* Action Column */}
        <div className="flex items-center justify-between sm:justify-end gap-5 border-t sm:border-t-0 pt-3 sm:pt-0 shrink-0">
          <div className="text-left sm:text-right">
            <span className="text-[10px] uppercase font-bold text-muted-foreground">
              Current Lowest
            </span>
            <p className="text-2xl sm:text-3xl font-black text-foreground font-mono leading-none tabular-nums">
              {formatPrice(alert.currentLowestPrice)}
            </p>
          </div>

          <Link
            href={`/flights?from=${alert.origin.iata}&to=${alert.destination.iata}&adults=1&cabin=economy`}
          >
            <Button
              size="sm"
              className="font-bold gap-1.5 min-h-[40px] px-4 rounded-xl shadow-xs"
            >
              <span>View Flights</span>
              <ArrowRight className="size-3.5" />
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
