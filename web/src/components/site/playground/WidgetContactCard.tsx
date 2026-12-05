"use client";

import React, { useState } from "react";
import { User, Mail, Phone, Building2, Tag, Check, Calendar } from "lucide-react";

export function WidgetContactCard() {
  const [synced, setSynced] = useState(false);

  return (
    <div className="w-full max-w-md mx-auto p-5 rounded-2xl border border-border/80 bg-card/90 backdrop-blur-xl shadow-xl space-y-4">
      {/* Entity Profile Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-indigo-500/15 border border-indigo-500/30 flex items-center justify-center text-indigo-600 dark:text-cyan-400 font-bold font-mono">
            SL
          </div>
          <div>
            <h4 className="text-sm font-bold text-foreground">Sarah Lin</h4>
            <p className="text-[11px] font-mono text-muted-foreground">VP of Procurement • Apex Global</p>
          </div>
        </div>
        <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30">
          Entity Verified
        </span>
      </div>

      {/* Relational Attributes */}
      <div className="space-y-2 text-xs">
        <div className="flex items-center gap-2 text-muted-foreground">
          <Mail className="w-3.5 h-3.5 text-indigo-500" />
          <span className="font-mono text-[11px]">sarah.lin@apexglobal.com</span>
        </div>
        <div className="flex items-center gap-2 text-muted-foreground">
          <Building2 className="w-3.5 h-3.5 text-cyan-500" />
          <span className="font-mono text-[11px]">Apex Logistics Hub • Singapore</span>
        </div>
        <div className="flex items-center gap-2 text-muted-foreground">
          <Calendar className="w-3.5 h-3.5 text-emerald-500" />
          <span className="font-mono text-[11px]">Last Touch: Gmail MCP Thread (Today, 2:15 PM)</span>
        </div>
      </div>

      {/* Linked Entity Pill */}
      <div className="p-2.5 rounded-lg border border-border bg-muted/30 flex items-center justify-between text-xs">
        <div>
          <span className="text-[10px] uppercase font-mono text-muted-foreground">Active Linked Deal</span>
          <div className="font-semibold text-foreground">$240,000 Q3 Supply Expansion</div>
        </div>
        <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-indigo-500/10 text-indigo-600 dark:text-cyan-400">
          Stage: In Review
        </span>
      </div>

      {/* Interactive Trigger Button */}
      <button
        type="button"
        onClick={() => setSynced(!synced)}
        className="w-full py-2.5 rounded-xl text-xs font-semibold font-mono border border-border bg-foreground text-background hover:opacity-90 flex items-center justify-center gap-2 transition-all"
      >
        {synced ? (
          <>
            <Check className="w-3.5 h-3.5 text-emerald-400" /> Synced to Production Ledger
          </>
        ) : (
          "Simulate Orca CRM Sync"
        )}
      </button>
    </div>
  );
}
