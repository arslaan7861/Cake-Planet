"use client";

import React, { useState } from "react";
import { ShieldAlert, CheckCircle2, XCircle, ArrowRight, RotateCcw } from "lucide-react";

export function WidgetReviewGate() {
  const [decision, setDecision] = useState<"pending" | "approved" | "rejected">("pending");

  return (
    <div className="w-full max-w-md mx-auto p-5 rounded-2xl border border-amber-500/40 bg-card/90 backdrop-blur-xl shadow-xl space-y-4">
      {/* Review Gate Alert Header */}
      <div className="flex items-center justify-between border-b border-border/60 pb-3">
        <div className="flex items-center gap-2 text-xs font-mono font-bold text-amber-600 dark:text-amber-400">
          <ShieldAlert className="w-4 h-4" />
          <span>Human-in-the-Loop Gate</span>
        </div>
        <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/30">
          High Impact
        </span>
      </div>

      {decision === "pending" ? (
        <div className="space-y-3">
          <div className="p-3 rounded-xl border border-border bg-background space-y-1.5">
            <div className="text-xs font-bold text-foreground">Action: Mutate Payment Terms</div>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Supplier <span className="text-foreground font-semibold">Apex Global</span> requested shifting contract payment terms from Net 30 to Net 15.
            </p>
            <div className="text-[11px] font-mono text-amber-600 dark:text-amber-400">
              Impact: Accelerates cash outflow by 15 days ($45,000).
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2 pt-1">
            <button
              type="button"
              onClick={() => setDecision("rejected")}
              className="py-2 px-3 rounded-lg border border-border text-xs font-semibold text-foreground hover:bg-muted transition-colors flex items-center justify-center gap-1.5"
            >
              <XCircle className="w-3.5 h-3.5 text-rose-500" /> Renegotiate
            </button>
            <button
              type="button"
              onClick={() => setDecision("approved")}
              className="py-2 px-3 rounded-lg bg-emerald-600 text-white text-xs font-semibold hover:bg-emerald-700 transition-colors flex items-center justify-center gap-1.5"
            >
              <CheckCircle2 className="w-3.5 h-3.5" /> Approve Revision
            </button>
          </div>
        </div>
      ) : decision === "approved" ? (
        <div className="p-4 rounded-xl border border-emerald-500/40 bg-emerald-500/10 text-center space-y-2">
          <CheckCircle2 className="w-8 h-8 text-emerald-500 mx-auto" />
          <div className="text-xs font-bold text-foreground">Mutation Confirmed & Signed</div>
          <p className="text-[11px] text-muted-foreground font-mono">
            Orca dispatched confirmation via Gmail MCP and updated the Net 15 ledger entry.
          </p>
          <button
            type="button"
            onClick={() => setDecision("pending")}
            className="text-[11px] font-mono text-indigo-600 dark:text-cyan-400 underline pt-1"
          >
            Reset Simulation
          </button>
        </div>
      ) : (
        <div className="p-4 rounded-xl border border-rose-500/40 bg-rose-500/10 text-center space-y-2">
          <XCircle className="w-8 h-8 text-rose-500 mx-auto" />
          <div className="text-xs font-bold text-foreground">Renegotiation Triggered</div>
          <p className="text-[11px] text-muted-foreground font-mono">
            Orca drafted a polite counter-offer maintaining standard Net 30 terms.
          </p>
          <button
            type="button"
            onClick={() => setDecision("pending")}
            className="text-[11px] font-mono text-indigo-600 dark:text-cyan-400 underline pt-1"
          >
            Reset Simulation
          </button>
        </div>
      )}
    </div>
  );
}
