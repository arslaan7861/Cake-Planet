"use client";

import React, { useState } from "react";
import { TrendingUp, DollarSign, Activity, CheckCircle2 } from "lucide-react";

export function WidgetScorecard() {
  const [metricTimeframe, setMetricTimeframe] = useState<"7d" | "30d" | "90d">("30d");

  const data = {
    "7d": { arr: "$124,500", growth: "+14.2%", health: "98.9%", cycles: "142 runs" },
    "30d": { arr: "$485,000", growth: "+28.6%", health: "97.4%", cycles: "580 runs" },
    "90d": { arr: "$1,420,000", growth: "+41.1%", health: "96.8%", cycles: "1,750 runs" },
  }[metricTimeframe];

  return (
    <div className="w-full max-w-xl mx-auto p-5 rounded-2xl border border-border/80 bg-card/90 backdrop-blur-xl shadow-xl space-y-4">
      {/* Timeframe Filter Bar */}
      <div className="flex items-center justify-between border-b border-border/60 pb-3">
        <div>
          <h4 className="text-sm font-bold text-foreground">Autonomous KPI Scorecard</h4>
          <p className="text-[11px] font-mono text-muted-foreground">Synthesized via Orca Analytics Engine</p>
        </div>
        <div className="flex items-center gap-1">
          {(["7d", "30d", "90d"] as const).map((t) => (
            <button
              key={t}
              onClick={() => setMetricTimeframe(t)}
              className={`px-2 py-0.5 rounded text-xs font-mono transition-colors ${
                metricTimeframe === t
                  ? "bg-primary text-primary-foreground font-semibold"
                  : "text-muted-foreground hover:bg-muted"
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* Metric Cards Grid */}
      <div className="grid grid-cols-2 gap-3 text-xs">
        <div className="p-3 rounded-xl border border-border bg-background space-y-1">
          <div className="text-[10px] uppercase font-mono text-muted-foreground flex items-center justify-between">
            <span>Pipeline ARR</span>
            <DollarSign className="w-3.5 h-3.5 text-indigo-500" />
          </div>
          <div className="text-xl font-bold font-mono text-foreground">{data.arr}</div>
          <div className="text-[10px] text-emerald-600 dark:text-emerald-400 font-mono font-medium flex items-center gap-1">
            <TrendingUp className="w-3 h-3" /> {data.growth} velocity
          </div>
        </div>

        <div className="p-3 rounded-xl border border-border bg-background space-y-1">
          <div className="text-[10px] uppercase font-mono text-muted-foreground flex items-center justify-between">
            <span>Operational Health</span>
            <Activity className="w-3.5 h-3.5 text-cyan-500" />
          </div>
          <div className="text-xl font-bold font-mono text-indigo-600 dark:text-cyan-400">{data.health}</div>
          <div className="text-[10px] text-muted-foreground font-mono">{data.cycles} executed</div>
        </div>
      </div>

      <div className="p-2.5 rounded-lg border border-border/60 bg-muted/30 flex items-center justify-between text-xs font-mono text-muted-foreground">
        <span>Zero manual calculation errors</span>
        <span className="text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
          <CheckCircle2 className="w-3.5 h-3.5" /> 100% Relational Precision
        </span>
      </div>
    </div>
  );
}
