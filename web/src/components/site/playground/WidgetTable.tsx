"use client";

import React, { useState } from "react";
import { Search, Filter, AlertTriangle, CheckCircle2, ArrowUpDown } from "lucide-react";

interface Row {
  sku: string;
  name: string;
  stock: number;
  threshold: number;
  status: "Optimal" | "Low Stock" | "Reordered";
}

const ROWS: Row[] = [
  { sku: "SKU-902", name: "Grade-A Lithium Cells", stock: 1240, threshold: 500, status: "Optimal" },
  { sku: "SKU-418", name: "Anodized Aluminum Casing", stock: 180, threshold: 300, status: "Low Stock" },
  { sku: "SKU-773", name: "High-Torque Actuators", stock: 85, threshold: 100, status: "Reordered" },
  { sku: "SKU-105", name: "Thermal Conductive Pads", stock: 4200, threshold: 1500, status: "Optimal" },
];

export function WidgetTable() {
  const [filter, setFilter] = useState("");

  const filtered = ROWS.filter(
    (r) =>
      r.name.toLowerCase().includes(filter.toLowerCase()) ||
      r.sku.toLowerCase().includes(filter.toLowerCase())
  );

  return (
    <div className="w-full max-w-2xl mx-auto p-5 rounded-2xl border border-border/80 bg-card/90 backdrop-blur-xl shadow-xl space-y-4">
      {/* Search & Actions Header */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="relative w-full sm:w-64">
          <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            placeholder="Filter entities or SKU..."
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="w-full pl-8 pr-3 py-1.5 rounded-lg border border-border bg-background text-xs text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary"
          />
        </div>
        <div className="text-[11px] font-mono text-muted-foreground self-end sm:self-auto">
          Showing {filtered.length} Materialized Records
        </div>
      </div>

      {/* Interactive Table Grid */}
      <div className="overflow-x-auto rounded-xl border border-border/70">
        <table className="w-full text-left text-xs">
          <thead className="bg-muted/50 border-b border-border/60 text-[11px] font-mono uppercase tracking-wider text-muted-foreground">
            <tr>
              <th className="p-3">SKU</th>
              <th className="p-3">Entity Description</th>
              <th className="p-3">Stock</th>
              <th className="p-3">Threshold</th>
              <th className="p-3">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border/40 font-mono">
            {filtered.map((row) => (
              <tr key={row.sku} className="hover:bg-muted/20 transition-colors">
                <td className="p-3 font-semibold text-indigo-600 dark:text-cyan-400">{row.sku}</td>
                <td className="p-3 font-sans text-foreground">{row.name}</td>
                <td className="p-3 text-foreground">{row.stock}</td>
                <td className="p-3 text-muted-foreground">{row.threshold}</td>
                <td className="p-3">
                  {row.status === "Low Stock" ? (
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] border border-rose-500/30 bg-rose-500/10 text-rose-600 dark:text-rose-400">
                      <AlertTriangle className="w-3 h-3" /> Low
                    </span>
                  ) : row.status === "Reordered" ? (
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] border border-amber-500/30 bg-amber-500/10 text-amber-600 dark:text-amber-400">
                      In Transit
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] border border-emerald-500/30 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                      <CheckCircle2 className="w-3 h-3" /> Optimal
                    </span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
