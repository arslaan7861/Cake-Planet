"use client";

import React, { useState } from "react";
import { WidgetContactCard } from "./WidgetContactCard";
import { WidgetTable } from "./WidgetTable";
import { WidgetScorecard } from "./WidgetScorecard";
import { WidgetReviewGate } from "./WidgetReviewGate";
import { Sparkles, User, Table, BarChart2, ShieldCheck } from "lucide-react";

export function ArtifactPlayground() {
  const [activeTab, setActiveTab] = useState<"card" | "table" | "kpi" | "gate">("card");

  const tabs = [
    { id: "card", label: "Contact Entity", icon: User },
    { id: "table", label: "Dynamic Table", icon: Table },
    { id: "kpi", label: "Executive KPI", icon: BarChart2 },
    { id: "gate", label: "Review Gate", icon: ShieldCheck },
  ] as const;

  return (
    <section id="playground" className="py-20 md:py-28 border-t border-border/60 bg-background/50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-indigo-600 dark:text-cyan-400 font-semibold">
            <Sparkles className="w-3.5 h-3.5" /> Artifact Playground
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-foreground font-sans">
            Test Live Materialized Artifacts
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
            Click through real-world KoreOS widgets. Experience how queries and agent actions render as interactive, fully typed frontend components.
          </p>

          {/* Interactive Tab Switcher */}
          <div className="inline-flex items-center p-1 rounded-xl border border-border bg-card/80 backdrop-blur-md shadow-xs pt-1">
            {tabs.map((t) => {
              const Icon = t.icon;
              const isActive = activeTab === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setActiveTab(t.id)}
                  className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-mono transition-all duration-200 ${
                    isActive
                      ? "bg-foreground text-background font-semibold shadow-xs"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">{t.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Sandbox Preview Container */}
        <div className="min-h-[420px] flex items-center justify-center p-4 sm:p-8 rounded-3xl border border-border/60 bg-muted/20 backdrop-blur-md">
          {activeTab === "card" && <WidgetContactCard />}
          {activeTab === "table" && <WidgetTable />}
          {activeTab === "kpi" && <WidgetScorecard />}
          {activeTab === "gate" && <WidgetReviewGate />}
        </div>
      </div>
    </section>
  );
}
