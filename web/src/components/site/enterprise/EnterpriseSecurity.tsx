import React from "react";
import { ShieldCheck, Lock, Activity, Database, Server, RefreshCw } from "lucide-react";

export function EnterpriseSecurity() {
  return (
    <section id="enterprise" className="py-20 md:py-28 border-t border-border/60 bg-muted/10 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-emerald-600 dark:text-emerald-400 font-semibold">
            <ShieldCheck className="w-3.5 h-3.5" /> Enterprise Ironclad Architecture
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-foreground font-sans">
            Engineered for Mission-Critical Reliability
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
            KoreOS decouples business logic from low-level storage. Strict core isolation guarantees zero credential leakage and 100% deterministic human oversight.
          </p>
        </div>

        {/* 3 Architecture Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Pillar 1: Pure Core SDK Isolation */}
          <div className="p-6 rounded-2xl border border-border bg-card/80 backdrop-blur-xl shadow-lg space-y-4">
            <div className="w-10 h-10 rounded-xl bg-indigo-500/15 border border-indigo-500/30 flex items-center justify-center text-indigo-600 dark:text-cyan-400">
              <Lock className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-foreground">100% Core SDK Isolation</h3>
              <p className="text-xs text-muted-foreground mt-1.5 leading-relaxed">
                The orchestration core (<code className="text-indigo-600 dark:text-cyan-400">src/orca/core/</code>) is database-free and domain-agnostic. Zero vendor lock-in and zero SQL injection planes.
              </p>
            </div>
            <div className="p-2.5 rounded-lg bg-background border border-border/50 font-mono text-[11px] text-muted-foreground">
              Zero imports of database drivers or CRM schemas in agent core.
            </div>
          </div>

          {/* Pillar 2: High-Throughput Redis SSE Stream */}
          <div className="p-6 rounded-2xl border border-border bg-card/80 backdrop-blur-xl shadow-lg space-y-4">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-600 dark:text-emerald-400">
              <Activity className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-foreground">Streaming-First Redis Event Bus</h3>
              <p className="text-xs text-muted-foreground mt-1.5 leading-relaxed">
                High-throughput Server-Sent Events (SSE) with instant turn reconnection and state resumption on network hiccups or browser refresh.
              </p>
            </div>
            <div className="p-2.5 rounded-lg bg-background border border-border/50 font-mono text-[11px] text-muted-foreground">
              Instant checkpointing via injected BaseCheckpointSaver interface.
            </div>
          </div>

          {/* Pillar 3: Human-in-the-Loop Safe Gates */}
          <div className="p-6 rounded-2xl border border-border bg-card/80 backdrop-blur-xl shadow-lg space-y-4">
            <div className="w-10 h-10 rounded-xl bg-amber-500/15 border border-amber-500/30 flex items-center justify-center text-amber-600 dark:text-amber-400">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-foreground">Deterministic Oversight</h3>
              <p className="text-xs text-muted-foreground mt-1.5 leading-relaxed">
                High-impact financial or schema operations trigger interactive review cards. Humans retain absolute sign-off authority.
              </p>
            </div>
            <div className="p-2.5 rounded-lg bg-background border border-border/50 font-mono text-[11px] text-muted-foreground">
              Immutable audit ledger and one-click rollback checkpoints.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
