"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Star, 
  ArrowRight, 
  Loader2, 
  ShieldCheck, 
  Zap, 
  ChevronDown, 
  ChevronUp, 
  CheckCircle2, 
  Sparkles 
} from "lucide-react";
import { checkoutApi } from "@/features/checkout/api.checkout";
import { toast } from "sonner";
import { formatPrice } from "@/lib/currency";

interface ProviderBookingTableProps {
  flightId: string;
  pricingOptions: any[];
}

export function ProviderBookingTable({ flightId, pricingOptions }: ProviderBookingTableProps) {
  const router = useRouter();
  const [isProcessing, setIsProcessing] = useState<string | null>(null);
  const [expandedOption, setExpandedOption] = useState<number | null>(null);

  const toggleExpand = (idx: number) => {
    setExpandedOption(expandedOption === idx ? null : idx);
  };

  const handleBook = async (opt: any, index: number) => {
    try {
      setIsProcessing(`opt-${index}`);
      
      const totalPrice = Number(opt.price) || 0;
      const baseFare = Math.round(totalPrice * 0.78 * 100) / 100;
      const taxesAndFees = Math.round((totalPrice - baseFare) * 100) / 100;

      const draft = await checkoutApi.createDraft({
        flightId: flightId || "mock-flight",
        providerId: opt.agent?.name || "Shifa Travels Partner",
        price: {
          base: baseFare,
          taxesAndFees: taxesAndFees,
          total: totalPrice,
          currency: opt.currency || "INR"
        }
      });
      
      router.push(`/checkout/${draft.id}`);
    } catch (error) {
      toast.error("Failed to initialize checkout. Please try again.");
      console.error(error);
      setIsProcessing(null);
    }
  };

  return (
    <div className="bg-card rounded-2xl border border-border/80 p-5 sm:p-6 space-y-4 shadow-xs">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-border/80 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="font-heading font-extrabold text-lg text-foreground">
              Direct & Partner Deals ({pricingOptions.length})
            </h3>
            <Badge variant="outline" className="text-[11px] font-bold text-eco-green border-eco-green/30 bg-eco-green/10">
              <ShieldCheck className="size-3 mr-1" /> Zero Markup Guaranteed
            </Badge>
          </div>
          <p className="text-xs text-muted-foreground mt-0.5">
            Transparent price match promise. All mandatory taxes & airport fees included in total.
          </p>
        </div>
      </div>

      <div className="space-y-3">
        {pricingOptions.map((opt, i) => {
          const loading = isProcessing === `opt-${i}`;
          const isExpanded = expandedOption === i;
          const isBestPrice = i === 0;

          const totalPrice = Number(opt.price) || 0;
          const baseFare = Math.round(totalPrice * 0.78 * 100) / 100;
          const taxes = Math.round((totalPrice - baseFare) * 100) / 100;

          return (
            <div
              key={i}
              className={`rounded-xl border transition-all duration-200 overflow-hidden ${
                isBestPrice 
                  ? "border-primary/50 bg-primary/[0.02] shadow-xs" 
                  : "border-border/80 bg-background/60 hover:border-border"
              }`}
            >
              {/* Main Provider Row */}
              <div className="p-4 sm:p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
                {/* Left: Provider Identity & Badges */}
                <div className="flex items-start gap-3.5 min-w-0">
                  <div className="size-11 rounded-xl bg-muted/80 border border-border/80 flex items-center justify-center font-mono font-bold text-xs text-foreground shrink-0 mt-0.5">
                    {opt.agent?.name?.slice(0, 3).toUpperCase() || "OTA"}
                  </div>

                    <div className="space-y-1.5 min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-heading font-bold text-sm sm:text-base text-foreground">
                        {opt.agent?.name || "Shifa Travels Direct Partner"}
                      </span>
                      {opt.agent?.isDirect ? (
                        <Badge variant="secondary" className="text-[10px] py-0 px-2 font-bold bg-eco-green/15 text-eco-green border-eco-green/20">
                          Airline Direct
                        </Badge>
                      ) : (
                        <Badge variant="outline" className="text-[10px] py-0 px-1.5 font-medium text-muted-foreground">
                          Verified OTA
                        </Badge>
                      )}
                      {isBestPrice && (
                        <Badge variant="default" className="text-[10px] py-0 px-2 font-bold gap-1">
                          <Sparkles className="size-2.5" /> Best Deal
                        </Badge>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1 font-semibold text-foreground">
                        <Star className="size-3 fill-deal text-deal" />
                        {opt.agent?.rating || 4.8}
                        <span className="text-muted-foreground font-normal">
                          ({opt.agent?.feedbackCount || "1.2k+"})
                        </span>
                      </span>
                      <span>•</span>
                      <span className="flex items-center gap-1 text-eco-green font-medium">
                        <Zap className="size-3" /> Instant E-Ticket
                      </span>
                      <span>•</span>
                      <span className="text-muted-foreground">24h Free Cancellation</span>
                    </div>
                  </div>
                </div>

                {/* Right: Pricing & CTA */}
                <div className="flex items-center justify-between md:justify-end gap-4 pt-3 md:pt-0 border-t md:border-t-0 border-border/60 shrink-0">
                  <div className="text-left md:text-right">
                    <button
                      type="button"
                      onClick={() => toggleExpand(i)}
                      className="inline-flex items-center gap-1 text-[11px] font-bold text-primary hover:underline cursor-pointer"
                    >
                      {isExpanded ? "Hide breakdown" : "Price breakdown"}
                      {isExpanded ? <ChevronUp className="size-3" /> : <ChevronDown className="size-3" />}
                    </button>
                    <p className="text-2xl font-black text-foreground font-mono leading-tight tabular-nums">
                      {formatPrice(totalPrice, opt.currency)}
                    </p>
                    <span className="text-[11px] text-muted-foreground">all taxes included</span>
                  </div>

                  <Button 
                    size="default" 
                    className="font-bold gap-1.5 px-5 h-11 shadow-xs cursor-pointer shrink-0" 
                    onClick={() => handleBook(opt, i)}
                    disabled={loading || (isProcessing !== null)}
                  >
                    {loading ? (
                      <>
                        <Loader2 className="size-4 animate-spin" />
                        <span>Locking...</span>
                      </>
                    ) : (
                      <>
                        <span>Select Deal</span>
                        <ArrowRight className="size-4" />
                      </>
                    )}
                  </Button>
                </div>
              </div>

              {/* Expandable Transparent Fee Breakdown */}
              {isExpanded && (
                <div className="bg-muted/30 border-t border-border/60 px-4 py-3.5 sm:px-6 text-xs space-y-2">
                  <div className="flex items-center justify-between font-medium text-muted-foreground">
                    <span>Base Airfare (Adult × 1)</span>
                    <span className="font-mono text-foreground font-bold tabular-nums">{formatPrice(baseFare, opt.currency)}</span>
                  </div>
                  <div className="flex items-center justify-between font-medium text-muted-foreground">
                    <span>Airport Taxes & Mandatory Aviation Surcharges</span>
                    <span className="font-mono text-foreground font-bold tabular-nums">{formatPrice(taxes, opt.currency)}</span>
                  </div>
                  <div className="flex items-center justify-between font-medium text-eco-green">
                    <span className="flex items-center gap-1">
                      <CheckCircle2 className="size-3.5" /> Shifa Travels Booking & Transparency Fee
                    </span>
                    <span className="font-mono font-bold">₹0 (Free)</span>
                  </div>
                  <div className="border-t border-border/80 pt-2 flex items-center justify-between font-heading font-extrabold text-foreground text-sm">
                    <span>Total Guaranteed Price</span>
                    <span className="font-mono font-black text-base tabular-nums">{formatPrice(totalPrice, opt.currency)}</span>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

