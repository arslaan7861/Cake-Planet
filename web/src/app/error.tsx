"use client";

import * as React from "react";
import Link from "next/link";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import {
  AlertTriangle,
  RefreshCw,
  Home,
  Copy,
  Check,
  Radio,
  Server,
  Database,
  ArrowRight,
  HelpCircle,
  Plane,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";

export default function ErrorBoundary({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const containerRef = React.useRef<HTMLDivElement>(null);
  const [copied, setCopied] = React.useState(false);
  const [isRetrying, setIsRetrying] = React.useState(false);

  const digestId = error.digest || `TEL-${Math.random().toString(36).substring(2, 8).toUpperCase()}`;

  useGSAP(
    () => {
      gsap.from(".error-anim-box", {
        y: 20,
        opacity: 0,
        duration: 0.6,
        stagger: 0.08,
        ease: "power3.out",
      });
    },
    { scope: containerRef }
  );

  const handleCopyDigest = async () => {
    try {
      await navigator.clipboard.writeText(
        `SHIFATRAVELS_TELEMETRY_ERROR [Digest: ${digestId}] [Message: ${error.message || "Unknown error"}]`
      );
      setCopied(true);
      toast.success("Diagnostic telemetry log copied to clipboard");
      setTimeout(() => setCopied(false), 2500);
    } catch {
      toast.error("Failed to copy diagnostic ID");
    }
  };

  const handleRetry = () => {
    setIsRetrying(true);
    setTimeout(() => {
      reset();
      setIsRetrying(false);
    }, 400);
  };

  return (
    <div
      ref={containerRef}
      className="min-h-[85vh] flex items-center justify-center px-4 sm:px-6 lg:px-8 py-12"
    >
      <div className="max-w-2xl w-full space-y-8">
        {/* Error Header */}
        <div className="error-anim-box text-center space-y-4">
          <div className="relative size-16 mx-auto flex items-center justify-center">
            <div className="absolute inset-0 rounded-2xl bg-destructive/10 animate-ping opacity-60" />
            <div className="relative size-16 rounded-2xl bg-card border-2 border-destructive/30 flex items-center justify-center text-destructive shadow-sm">
              <AlertTriangle className="size-8" />
            </div>
          </div>

          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-destructive/10 text-destructive border border-destructive/20 text-xs font-mono font-bold tracking-wider uppercase">
              <Radio className="size-3.5 animate-pulse" />
              <span>TELEMETRY ANOMALY // 500 INTERNAL STREAM</span>
            </div>

            <h1 className="text-3xl sm:text-4xl font-extrabold font-heading text-foreground tracking-tight">
              Flight Telemetry Interrupted
            </h1>

            <p className="text-sm text-muted-foreground max-w-md mx-auto leading-relaxed">
              We encountered an unexpected data discrepancy while synchronizing
              with global flight distribution engines.
            </p>
          </div>
        </div>

        {/* 📟 Avionics Diagnostic Readout Box */}
        <div className="error-anim-box rounded-2xl bg-card border border-border overflow-hidden shadow-xs">
          <div className="px-5 py-3.5 bg-muted/40 border-b border-border/80 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Server className="size-4 text-primary" />
              <span className="text-xs font-bold font-heading text-foreground uppercase tracking-wider">
                System Health Diagnostics
              </span>
            </div>
            <Badge variant="outline" className="text-[10px] font-mono">
              LIVE TELEMETRY
            </Badge>
          </div>

          <div className="p-5 space-y-4">
            {/* Feed Status Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="p-3 rounded-xl bg-background border border-border/60 space-y-1">
                <div className="flex items-center justify-between text-[11px] text-muted-foreground">
                  <span>GDS Gateway</span>
                  <span className="size-2 rounded-full bg-eco-green animate-pulse" />
                </div>
                <div className="text-xs font-bold font-mono text-foreground">
                  Connected (24ms)
                </div>
              </div>

              <div className="p-3 rounded-xl bg-background border border-border/60 space-y-1">
                <div className="flex items-center justify-between text-[11px] text-muted-foreground">
                  <span>Pricing Engine</span>
                  <span className="size-2 rounded-full bg-deal animate-pulse" />
                </div>
                <div className="text-xs font-bold font-mono text-foreground">
                  Standby (Reconnecting)
                </div>
              </div>

              <div className="p-3 rounded-xl bg-background border border-border/60 space-y-1">
                <div className="flex items-center justify-between text-[11px] text-muted-foreground">
                  <span>Flight Feed</span>
                  <span className="size-2 rounded-full bg-destructive" />
                </div>
                <div className="text-xs font-bold font-mono text-foreground">
                  Stream Interrupted
                </div>
              </div>
            </div>

            {/* Diagnostic ID Bar */}
            <div className="p-3.5 rounded-xl bg-muted/30 border border-border/60 flex items-center justify-between gap-3">
              <div className="space-y-0.5">
                <span className="text-[10px] uppercase font-mono tracking-wider text-muted-foreground block">
                  Diagnostic Identifier
                </span>
                <span className="text-xs font-mono font-bold text-foreground">
                  {digestId}
                </span>
              </div>

              <Button
                variant="outline"
                size="sm"
                onClick={handleCopyDigest}
                className="h-8 px-3 rounded-lg text-xs font-semibold gap-1.5"
              >
                {copied ? (
                  <>
                    <Check className="size-3.5 text-eco-green" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="size-3.5" />
                    <span>Copy Telemetry Log</span>
                  </>
                )}
              </Button>
            </div>
          </div>
        </div>

        {/* 🛠️ Self-Healing Recovery Actions */}
        <div className="error-anim-box flex flex-col sm:flex-row items-center justify-center gap-3">
          <Button
            onClick={handleRetry}
            disabled={isRetrying}
            size="lg"
            className="w-full sm:w-auto font-bold gap-2 rounded-xl shadow-xs min-h-[44px] px-8"
          >
            <RefreshCw className={`size-4 ${isRetrying ? "animate-spin" : ""}`} />
            <span>{isRetrying ? "Re-establishing..." : "Re-establish Flight Telemetry"}</span>
          </Button>

          <Link href="/" className="w-full sm:w-auto">
            <Button
              variant="outline"
              size="lg"
              className="w-full font-bold gap-2 rounded-xl min-h-[44px]"
            >
              <Home className="size-4" />
              <span>Return to Flight Deck</span>
            </Button>
          </Link>
        </div>

        {/* ✈️ Safe-Landing Cached Routes */}
        <div className="error-anim-box pt-4 border-t border-border/70 text-center space-y-3">
          <p className="text-xs font-semibold text-muted-foreground">
            Emergency Diversion Routes (Safe Landing)
          </p>

          <div className="flex flex-wrap items-center justify-center gap-2">
            <Link
              href="/flights?from=DEL&to=BOM"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-card border border-border text-xs font-medium text-foreground hover:border-primary/40 hover:text-primary transition-colors"
            >
              <span>Delhi → Mumbai (₹3,499)</span>
              <ArrowRight className="size-3 text-muted-foreground" />
            </Link>
            <Link
              href="/flights?from=BOM&to=GOI"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-card border border-border text-xs font-medium text-foreground hover:border-primary/40 hover:text-primary transition-colors"
            >
              <span>Mumbai → Goa (₹2,899)</span>
              <ArrowRight className="size-3 text-muted-foreground" />
            </Link>
            <Link
              href="/faq"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-card border border-border text-xs font-medium text-foreground hover:border-primary/40 hover:text-primary transition-colors"
            >
              <HelpCircle className="size-3.5 text-primary" />
              <span>System FAQ</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
