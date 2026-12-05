"use client";

import React, { useState } from "react";
import { ChaosTabsVisual } from "./ChaosTabsVisual";
import { Layers, ArrowRight, Zap, RefreshCw } from "lucide-react";

export function ParadigmShiftSection() {
  const [activeMode, setActiveMode] = useState<"chaos" | "koreos">("koreos");

  return (
    <section id="paradigm-shift" className="py-20 md:py-28 border-t border-border/60 bg-muted/20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Section Header & Toggle */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-3">
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-indigo-600 dark:text-cyan-400 font-semibold">
              <Zap className="w-3.5 h-3.5" /> The Paradigm Shift
            </div>
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-foreground font-sans">
              From SaaS Fragmentation to{" "}
              <span className="text-indigo-600 dark:text-cyan-400">One Living Entity Plane</span>
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
              Traditional software forces you into static schemas, manual migrations, and brittle webhooks. KoreOS unifies every record, file, and interaction into a conversational operating graph.
            </p>
          </div>

          {/* Interactive Toggle Switch */}
          <div className="inline-flex items-center p-1 rounded-xl border border-border bg-card/80 backdrop-blur-md shadow-xs shrink-0 self-start md:self-auto">
            <button
              type="button"
              onClick={() => setActiveMode("chaos")}
              className={`px-4 py-2 rounded-lg text-xs font-mono font-medium transition-all duration-200 ${
                activeMode === "chaos"
                  ? "bg-rose-500/10 text-rose-600 dark:text-rose-400 border border-rose-500/30 shadow-xs font-semibold"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Fragmented Chaos
            </button>
            <button
              type="button"
              onClick={() => setActiveMode("koreos")}
              className={`px-4 py-2 rounded-lg text-xs font-mono font-medium transition-all duration-200 ${
                activeMode === "koreos"
                  ? "bg-indigo-600 text-white shadow-xs font-semibold"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              KoreOS Living Plane
            </button>
          </div>
        </div>

        {/* Visual Showcase Container */}
        <div>
          <ChaosTabsVisual mode={activeMode} />
        </div>

        {/* Footnote Metrics */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-4 border-t border-border/40 text-center sm:text-left">
          <div className="space-y-1">
            <div className="text-2xl font-bold font-mono text-foreground">0</div>
            <div className="text-xs text-muted-foreground">SQL migrations needed to model new operational data</div>
          </div>
          <div className="space-y-1">
            <div className="text-2xl font-bold font-mono text-indigo-600 dark:text-cyan-400">100%</div>
            <div className="text-xs text-muted-foreground">MCP-compatible external channel integration (Gmail, Calendar, Slack)</div>
          </div>
          <div className="space-y-1">
            <div className="text-2xl font-bold font-mono text-emerald-600 dark:text-emerald-400">60fps</div>
            <div className="text-xs text-muted-foreground">Real-time Redis SSE streamed interactive updates and recovery</div>
          </div>
        </div>
      </div>
    </section>
  );
}
