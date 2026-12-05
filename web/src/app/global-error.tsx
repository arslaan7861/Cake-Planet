"use client";

import * as React from "react";
import Link from "next/link";
import { AlertOctagon, RefreshCw, Home } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-background text-foreground antialiased flex items-center justify-center p-4">
        <div className="max-w-md w-full text-center space-y-6">
          <div className="size-16 rounded-2xl bg-destructive/10 text-destructive flex items-center justify-center mx-auto border border-destructive/20 shadow-sm">
            <AlertOctagon className="size-8" />
          </div>

          <div className="space-y-2">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-destructive/10 text-destructive text-xs font-mono font-bold">
              <span>SYSTEM GROUNDED // ROOT BOUNDARY</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold font-heading text-foreground">
              Critical System Interruption
            </h1>
            <p className="text-xs text-muted-foreground leading-relaxed">
              A root-level telemetry fault occurred. Re-synchronizing will
              re-establish flight engine services.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Button
              onClick={() => reset()}
              className="w-full sm:w-auto font-bold gap-2 rounded-xl"
            >
              <RefreshCw className="size-4" />
              <span>Re-synchronize Engine</span>
            </Button>
            <a
              href="/"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 h-10 px-4 rounded-xl border border-border text-sm font-bold text-foreground hover:bg-muted/40 transition-colors"
            >
              <Home className="size-4" />
              <span>Return Home</span>
            </a>
          </div>
        </div>
      </body>
    </html>
  );
}
