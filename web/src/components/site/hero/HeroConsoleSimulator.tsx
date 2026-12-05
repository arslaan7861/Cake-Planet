"use client";

import React, { useState } from "react";
import { Terminal, Bot, ArrowRight, CheckCircle2, AlertTriangle, Sparkles } from "lucide-react";

interface Preset {
  id: string;
  label: string;
  query: string;
  orcaResponse: string;
  entities: { title: string; meta: string; status: "synced" | "review" | "active" }[];
}

const PRESETS: Preset[] = [
  {
    id: "leads",
    label: "Inbound Leads",
    query: "Sync Gmail inbox for supplier quotes and auto-link to Q3 Deals.",
    orcaResponse: "Parsed 4 inbound quotes via Gmail MCP. Supplier 'Apex Ltd' proposed 15-day Net payment terms instead of 30. Clarification card triggered for Finance.",
    entities: [
      { title: "Supplier: Apex Ltd", meta: "Entity ID #E-9041 • Gmail Sync", status: "review" },
      { title: "Deal: Q3 Raw Material Expansion", meta: "$142,000 • In Negotiation", status: "active" },
    ],
  },
  {
    id: "inventory",
    label: "DTC Inventory",
    query: "Check SKU-801 batch velocity against warehouse reorder thresholds.",
    orcaResponse: "Dispatched Subagent-Inventory. Stock level: 320 units. Velocity: 45 units/day. Reorder triggered via ERP connector. Delivery scheduled for Friday.",
    entities: [
      { title: "SKU-801 Batch Reorder", meta: "Threshold: 300 units • Auto-Reordered", status: "synced" },
      { title: "Warehouse Bay 4B", meta: "Carrier: FreightLine • ETA: 48h", status: "active" },
    ],
  },
  {
    id: "bi",
    label: "BI Report",
    query: "Generate executive deliverable dashboard for Monday board review.",
    orcaResponse: "Synthesized relational graph across 12 client engagements. 10 on schedule, 2 flagged for client review. Materialized KPI scorecard attached.",
    entities: [
      { title: "Q3 Agency Deliverable Health", meta: "92% On Schedule • 3 Actions Pending", status: "synced" },
      { title: "Invoice Ledger #INV-2026", meta: "$340,000 Processed • 0 Failures", status: "synced" },
    ],
  },
];

export function HeroConsoleSimulator() {
  const [activePreset, setActivePreset] = useState<Preset>(PRESETS[0]);

  return (
    <div className="w-full rounded-2xl border border-border/80 bg-card/60 backdrop-blur-xl shadow-2xl overflow-hidden transition-all duration-300">
      {/* Console Header Bar */}
      <div className="px-4 py-3 border-b border-border/60 bg-muted/40 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-rose-500/80 inline-block" />
          <span className="w-3 h-3 rounded-full bg-amber-500/80 inline-block" />
          <span className="w-3 h-3 rounded-full bg-emerald-500/80 inline-block" />
          <span className="ml-2 font-mono text-xs text-muted-foreground flex items-center gap-1.5">
            <Terminal className="w-3.5 h-3.5 text-indigo-500" />
            koreos-interactive-simulator // orca-runtime
          </span>
        </div>
        {/* Preset Selector */}
        <div className="flex items-center gap-1.5">
          {PRESETS.map((p) => (
            <button
              key={p.id}
              onClick={() => setActivePreset(p)}
              className={`px-2.5 py-1 rounded-md text-xs font-mono transition-all duration-150 ${
                activePreset.id === p.id
                  ? "bg-primary text-primary-foreground font-semibold shadow-xs"
                  : "bg-muted/60 text-muted-foreground hover:bg-muted hover:text-foreground"
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>

      {/* Split Console Body */}
      <div className="grid grid-cols-1 lg:grid-cols-2 divide-y lg:divide-y-0 lg:divide-x divide-border/60">
        {/* Left: Conversational Orchestration Plane */}
        <div className="p-5 sm:p-6 space-y-4">
          <div className="space-y-1.5">
            <div className="text-[11px] font-mono uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-indigo-500" /> Operator Prompt
            </div>
            <div className="p-3 rounded-lg border border-border/50 bg-background/50 font-mono text-xs text-foreground flex items-start gap-2">
              <ArrowRight className="w-3.5 h-3.5 text-indigo-500 shrink-0 mt-0.5" />
              <span>{activePreset.query}</span>
            </div>
          </div>

          <div className="space-y-1.5">
            <div className="text-[11px] font-mono uppercase tracking-wider text-indigo-600 dark:text-indigo-400 flex items-center gap-1.5">
              <Bot className="w-3.5 h-3.5" /> Orca Executive Supervisor
            </div>
            <div className="p-3.5 rounded-lg border border-indigo-500/30 bg-indigo-500/5 font-sans text-xs text-foreground leading-relaxed">
              {activePreset.orcaResponse}
            </div>
          </div>
        </div>

        {/* Right: Live Entity Plane Stream */}
        <div className="p-5 sm:p-6 bg-muted/10 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-mono uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
              <Sparkles className="w-3 h-3 text-cyan-500" /> Dynamic Living Entities
            </span>
            <span className="text-[10px] font-mono text-emerald-600 dark:text-emerald-400">Zero SQL Migrations</span>
          </div>

          <div className="space-y-2.5">
            {activePreset.entities.map((entity, i) => (
              <div
                key={i}
                className="p-3 rounded-lg border border-border bg-card/80 hover:border-cyan-500/40 transition-colors duration-200 flex items-center justify-between"
              >
                <div>
                  <div className="text-xs font-semibold text-foreground">{entity.title}</div>
                  <div className="text-[11px] font-mono text-muted-foreground">{entity.meta}</div>
                </div>
                {entity.status === "review" ? (
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-mono font-medium border border-amber-500/40 bg-amber-500/10 text-amber-600 dark:text-amber-400">
                    <AlertTriangle className="w-3 h-3" /> Gate Pending
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-mono font-medium border border-emerald-500/40 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                    <CheckCircle2 className="w-3 h-3" /> Real-time Sync
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
