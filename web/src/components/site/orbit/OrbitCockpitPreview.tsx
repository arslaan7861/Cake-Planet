"use client";

import React from "react";
import { Mail, Calendar, Check, AlertCircle, ArrowUpRight, BarChart3, Database, Send } from "lucide-react";

export function OrbitCockpitPreview({ activeChapter }: { activeChapter: number }) {
  return (
    <div className="w-full h-full min-h-[380px] rounded-2xl border border-border/80 bg-card/80 backdrop-blur-xl p-5 sm:p-6 shadow-xl flex flex-col justify-between transition-all duration-300">
      {/* Chapter 0: Ingest & Model */}
      {activeChapter === 0 && (
        <div className="space-y-4 animate-in fade-in duration-300">
          <div className="flex items-center justify-between border-b border-border/60 pb-3">
            <span className="text-xs font-mono text-muted-foreground flex items-center gap-1.5">
              <Mail className="w-3.5 h-3.5 text-indigo-500" /> Inbound Ingest (Gmail MCP)
            </span>
            <span className="text-[10px] font-mono text-emerald-600 dark:text-emerald-400">Parsed in 180ms</span>
          </div>

          <div className="p-3 rounded-lg bg-muted/40 border border-border/50 text-xs font-mono text-muted-foreground">
            &quot;Hey team, signing off on the $95k Q3 retainers. Can we lock in sprint milestones starting next Tuesday? - Alex, Horizon Media&quot;
          </div>

          <div className="space-y-2">
            <span className="text-[11px] font-mono uppercase tracking-wider text-muted-foreground">Synthesized Relational Entities</span>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="p-2.5 rounded-lg border border-border bg-background">
                <div className="text-[10px] text-muted-foreground font-mono">Entity: Client</div>
                <div className="font-semibold text-foreground">Horizon Media</div>
              </div>
              <div className="p-2.5 rounded-lg border border-border bg-background">
                <div className="text-[10px] text-muted-foreground font-mono">Entity: Contract</div>
                <div className="font-semibold text-indigo-600 dark:text-cyan-400">$95,000 / Q3</div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Chapter 1: Autonomous Orchestration (Orca) */}
      {activeChapter === 1 && (
        <div className="space-y-4 animate-in fade-in duration-300">
          <div className="flex items-center justify-between border-b border-border/60 pb-3">
            <span className="text-xs font-mono text-indigo-600 dark:text-indigo-400 flex items-center gap-1.5 font-semibold">
              <Database className="w-3.5 h-3.5" /> Orca Supervisor Decomposition
            </span>
            <span className="text-[10px] font-mono text-indigo-500">2 Subagents Spawned</span>
          </div>

          <div className="p-3 rounded-lg border border-amber-500/30 bg-amber-500/5 text-xs text-foreground space-y-1">
            <div className="font-semibold text-amber-600 dark:text-amber-400 flex items-center gap-1.5">
              <AlertCircle className="w-3.5 h-3.5" /> Ambiguity Clarification Gate
            </div>
            <p className="text-[11px] text-muted-foreground">
              Client requested sprint start on national holiday. Orca paused to suggest shifting kickoff 24 hours prior to committing calendar event.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-2 text-xs">
            <div className="p-2.5 rounded-lg border border-border bg-background">
              <div className="text-[10px] text-indigo-500 font-mono">Worker 01</div>
              <div className="font-semibold text-foreground">Subagent-Deliverables</div>
            </div>
            <div className="p-2.5 rounded-lg border border-border bg-background">
              <div className="text-[10px] text-indigo-500 font-mono">Worker 02</div>
              <div className="font-semibold text-foreground">Subagent-Invoicing</div>
            </div>
          </div>
        </div>
      )}

      {/* Chapter 2: Two-Way Execution (MCP) */}
      {activeChapter === 2 && (
        <div className="space-y-4 animate-in fade-in duration-300">
          <div className="flex items-center justify-between border-b border-border/60 pb-3">
            <span className="text-xs font-mono text-emerald-600 dark:text-emerald-400 flex items-center gap-1.5 font-semibold">
              <Send className="w-3.5 h-3.5" /> MCP Execution Engine
            </span>
            <span className="text-[10px] font-mono text-muted-foreground">Audit Verified</span>
          </div>

          <div className="p-3 rounded-lg border border-border bg-background space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-foreground flex items-center gap-1.5">
                <Mail className="w-3 h-3 text-indigo-500" /> Drafted Gmail Context Response
              </span>
              <span className="text-[10px] font-mono text-emerald-600 dark:text-emerald-400">Ready</span>
            </div>
            <p className="text-[11px] text-muted-foreground">
              &quot;Hi Alex, milestone deliverables generated. Kickoff scheduled Wednesday at 10:00 AM EST to avoid the holiday.&quot;
            </p>
          </div>

          <div className="p-3 rounded-lg border border-border bg-background flex items-center justify-between text-xs">
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-cyan-500" />
              <div>
                <div className="font-semibold text-foreground">Google Calendar Synced</div>
                <div className="text-[10px] font-mono text-muted-foreground">Wednesday, 10:00 AM EST • 3 Attendees</div>
              </div>
            </div>
            <Check className="w-4 h-4 text-emerald-500" />
          </div>
        </div>
      )}

      {/* Chapter 3: Autonomous Intelligence */}
      {activeChapter === 3 && (
        <div className="space-y-4 animate-in fade-in duration-300">
          <div className="flex items-center justify-between border-b border-border/60 pb-3">
            <span className="text-xs font-mono text-cyan-600 dark:text-cyan-400 flex items-center gap-1.5 font-semibold">
              <BarChart3 className="w-3.5 h-3.5" /> Self-Synthesized Executive BI
            </span>
            <span className="text-[10px] font-mono text-indigo-500">Live SSE Stream</span>
          </div>

          <div className="grid grid-cols-2 gap-2 text-xs">
            <div className="p-3 rounded-lg border border-border bg-background space-y-1">
              <div className="text-[10px] uppercase font-mono text-muted-foreground">Pipeline Health</div>
              <div className="text-lg font-bold font-mono text-foreground">$485,000</div>
              <div className="text-[10px] text-emerald-600 dark:text-emerald-400 font-mono">+28% vs previous month</div>
            </div>
            <div className="p-3 rounded-lg border border-border bg-background space-y-1">
              <div className="text-[10px] uppercase font-mono text-muted-foreground">On-Time Velocity</div>
              <div className="text-lg font-bold font-mono text-indigo-600 dark:text-cyan-400">96.4%</div>
              <div className="text-[10px] text-muted-foreground font-mono">14 sprints monitored</div>
            </div>
          </div>

          <div className="p-2.5 rounded-lg bg-muted/40 border border-border/50 text-[11px] font-mono text-muted-foreground flex items-center justify-between">
            <span>Dynamic KPI widget materialized with zero SQL boilerplate.</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-indigo-500" />
          </div>
        </div>
      )}

      {/* Telemetry Footer */}
      <div className="pt-3 border-t border-border/40 flex items-center justify-between text-[11px] font-mono text-muted-foreground">
        <span>State: Synchronized</span>
        <span className="text-indigo-600 dark:text-cyan-400 font-semibold">Orca Core Engine</span>
      </div>
    </div>
  );
}
