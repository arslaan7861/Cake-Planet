import React from "react";
import { EntityGraphVisual } from "./EntityGraphVisual";
import { Layers, Network, Database, Sparkles } from "lucide-react";

export function EntityPlaneSection() {
  return (
    <section id="entity-plane" className="py-20 md:py-28 border-t border-border/60 bg-muted/10 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-indigo-600 dark:text-cyan-400 font-semibold">
            <Network className="w-3.5 h-3.5" /> Schema-Agnostic Core
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-foreground font-sans">
            Tables Are Dead. <span className="text-indigo-600 dark:text-cyan-400">Long Live Entities.</span>
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
            In KoreOS, data does not live trapped in rigid SQL tables. Model customers, manufacturing batches, deliverables, or supply runs with total relational fluidity.
          </p>
        </div>

        {/* Visual Graph & Schema Inspector */}
        <div>
          <EntityGraphVisual />
        </div>

        {/* Core Architecture Highlights */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
          <div className="p-5 rounded-xl border border-border bg-card/60 space-y-2">
            <div className="w-8 h-8 rounded-lg bg-indigo-500/15 flex items-center justify-center text-indigo-600 dark:text-cyan-400">
              <Database className="w-4 h-4" />
            </div>
            <h3 className="text-sm font-bold text-foreground">Zero Schema Migrations</h3>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Add fields, nested arrays, and parent-child links anytime. The engine adapts schema versions seamlessly on the fly.
            </p>
          </div>

          <div className="p-5 rounded-xl border border-border bg-card/60 space-y-2">
            <div className="w-8 h-8 rounded-lg bg-cyan-500/15 flex items-center justify-center text-cyan-600 dark:text-cyan-400">
              <Network className="w-4 h-4" />
            </div>
            <h3 className="text-sm font-bold text-foreground">Relational Graph Traversal</h3>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Query relationships naturally: &quot;Show me all delayed invoices tied to manufacturing runs with raw material price hikes.&quot;
            </p>
          </div>

          <div className="p-5 rounded-xl border border-border bg-card/60 space-y-2">
            <div className="w-8 h-8 rounded-lg bg-emerald-500/15 flex items-center justify-center text-emerald-600 dark:text-emerald-400">
              <Sparkles className="w-4 h-4" />
            </div>
            <h3 className="text-sm font-bold text-foreground">Materialized Artifact Outputs</h3>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Query outputs don&apos;t spit raw JSON dumps. They materialize as interactive tables, filterable rosters, and actionable cards.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
