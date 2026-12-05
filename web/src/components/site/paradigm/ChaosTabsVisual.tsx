"use client";

import React from "react";
import { AlertCircle, CheckCircle2, ArrowRight, Table, Layers, FileSpreadsheet, GitBranch } from "lucide-react";

export function ChaosTabsVisual({ mode }: { mode: "chaos" | "koreos" }) {
  if (mode === "chaos") {
    return (
      <div className="relative w-full min-h-[380px] p-6 rounded-2xl border border-rose-500/20 bg-rose-500/[0.02] flex flex-col justify-center gap-4 transition-all duration-300">
        <div className="text-xs font-mono text-rose-500 font-semibold flex items-center gap-2">
          <AlertCircle className="w-4 h-4" /> 5 Disconnected SaaS Silos • Out of Sync
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          <div className="p-3.5 rounded-xl border border-border bg-card/60 shadow-xs space-y-1">
            <div className="text-xs font-semibold text-foreground flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-blue-500" /> Salesforce CRM
            </div>
            <p className="text-[11px] text-muted-foreground font-mono">Deal #402 stuck in 'Discovery' for 42 days. Unlinked to inventory.</p>
          </div>

          <div className="p-3.5 rounded-xl border border-border bg-card/60 shadow-xs space-y-1">
            <div className="text-xs font-semibold text-foreground flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-amber-500" /> Google Sheets
            </div>
            <p className="text-[11px] text-rose-500 font-mono">Error in cell F14: #REF! Invalid sheet reference from supplier tab.</p>
          </div>

          <div className="p-3.5 rounded-xl border border-border bg-card/60 shadow-xs space-y-1">
            <div className="text-xs font-semibold text-foreground flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-purple-500" /> Asana Backlog
            </div>
            <p className="text-[11px] text-muted-foreground font-mono">19 unassigned tasks with no context from client emails.</p>
          </div>

          <div className="p-3.5 rounded-xl border border-border bg-card/60 shadow-xs space-y-1">
            <div className="text-xs font-semibold text-foreground flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-teal-500" /> Metabase BI
            </div>
            <p className="text-[11px] text-muted-foreground font-mono">SQL query timed out after 30s. Needs engineering fix.</p>
          </div>

          <div className="p-3.5 rounded-xl border border-border bg-card/60 shadow-xs space-y-1 sm:col-span-2 lg:col-span-2">
            <div className="text-xs font-semibold text-foreground flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-orange-500" /> Zapier Automation
            </div>
            <p className="text-[11px] text-amber-500 font-mono">Webhook 401 rate-limited. 14 invoice notifications silently dropped.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative w-full min-h-[380px] p-6 rounded-2xl border border-emerald-500/30 bg-emerald-500/[0.03] flex flex-col justify-center gap-4 transition-all duration-300">
      <div className="flex items-center justify-between">
        <div className="text-xs font-mono text-emerald-600 dark:text-emerald-400 font-semibold flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4" /> KoreOS Living Entity Graph • Unified & Conversational
        </div>
        <span className="text-[11px] font-mono text-muted-foreground">Orca Co-Pilot Ready</span>
      </div>

      <div className="p-4 rounded-xl border border-border/80 bg-card/90 shadow-lg space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border/60 pb-3">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-md bg-indigo-500/10 text-indigo-500 flex items-center justify-center">
              <Layers className="w-3.5 h-3.5" />
            </div>
            <span className="text-xs font-bold text-foreground">Entity: Client [Acme Corp]</span>
          </div>
          <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-indigo-500/10 text-indigo-600 dark:text-cyan-400 font-medium">
            Schema-Free Dynamic Relational
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
          <div className="p-2.5 rounded-lg bg-muted/40 border border-border/40">
            <div className="text-[10px] uppercase font-mono text-muted-foreground">Active Deals</div>
            <div className="font-semibold text-foreground mt-0.5">$380,000 Expansion</div>
            <div className="text-[10px] text-emerald-600 dark:text-emerald-400 font-mono">Linked to Production Run</div>
          </div>
          <div className="p-2.5 rounded-lg bg-muted/40 border border-border/40">
            <div className="text-[10px] uppercase font-mono text-muted-foreground">Deliverables</div>
            <div className="font-semibold text-foreground mt-0.5">Sprint 3 of 4</div>
            <div className="text-[10px] text-indigo-600 dark:text-cyan-400 font-mono">Gmail MCP Synced</div>
          </div>
          <div className="p-2.5 rounded-lg bg-muted/40 border border-border/40">
            <div className="text-[10px] uppercase font-mono text-muted-foreground">Automated Action</div>
            <div className="font-semibold text-foreground mt-0.5">Kickoff Thursday</div>
            <div className="text-[10px] text-emerald-600 dark:text-emerald-400 font-mono">Google Calendar Booked</div>
          </div>
        </div>

        <div className="p-2.5 rounded-lg border border-indigo-500/30 bg-indigo-500/5 flex items-center justify-between text-xs font-mono">
          <span className="text-muted-foreground">Orca Status: Monitoring deliverable velocity. Zero manual data entry required.</span>
          <ArrowRight className="w-3.5 h-3.5 text-indigo-500" />
        </div>
      </div>
    </div>
  );
}
