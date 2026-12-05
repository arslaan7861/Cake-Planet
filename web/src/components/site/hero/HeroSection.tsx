import React from "react";
import { HeroConsoleSimulator } from "./HeroConsoleSimulator";
import { ArrowRight, Sparkles, Layers, ShieldCheck } from "lucide-react";

export function HeroSection() {
  return (
    <section className="relative pt-12 pb-20 md:pt-20 md:pb-28 overflow-hidden">
      {/* Subtle Ambient Radial Glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-indigo-500/10 dark:bg-indigo-600/15 rounded-full blur-[120px] pointer-events-none -z-10" />
      <div className="absolute top-1/3 right-1/4 w-[400px] h-[300px] bg-cyan-500/10 dark:bg-cyan-500/15 rounded-full blur-[100px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Narrative Header */}
        <div className="text-center max-w-4xl mx-auto space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-border/80 bg-card/60 backdrop-blur-md text-xs font-mono text-muted-foreground shadow-xs">
            <Sparkles className="w-3.5 h-3.5 text-indigo-500" />
            <span>The Self-Organizing Business OS</span>
            <span className="text-border">•</span>
            <span className="text-indigo-600 dark:text-cyan-400 font-semibold">Orca Core Inside</span>
          </div>

          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-foreground font-sans leading-[1.08]">
            The Intelligent Operating System for{" "}
            <span className="bg-gradient-to-r from-indigo-600 via-indigo-500 to-cyan-500 dark:from-indigo-400 dark:via-cyan-300 dark:to-cyan-400 bg-clip-text text-transparent">
              Business Entities
            </span>
          </h1>

          <p className="text-base sm:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Replace fragmented SaaS stacks—CRMs, ERPs, spreadsheets, and BI tools—with a unified, conversational entity plane powered by the Orca autonomous executive agent.
          </p>

          {/* Action CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
            <a
              href="#playground"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl font-semibold text-sm bg-foreground text-background hover:opacity-90 shadow-lg hover:shadow-indigo-500/10 transition-all duration-200"
            >
              Test Live Artifacts <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href="#operational-orbit"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl font-semibold text-sm border border-border bg-card/60 hover:bg-card text-foreground transition-all duration-200"
            >
              Explore Operational Orbit
            </a>
          </div>

          {/* Micro Value Propositions */}
          <div className="pt-4 flex flex-wrap items-center justify-center gap-6 text-xs text-muted-foreground font-mono">
            <span className="flex items-center gap-1.5">
              <Layers className="w-3.5 h-3.5 text-indigo-500" /> Schema-Agnostic
            </span>
            <span>•</span>
            <span className="flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-cyan-500" /> Native MCP Connectors
            </span>
            <span>•</span>
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" /> Safe Review Gates
            </span>
          </div>
        </div>

        {/* Hero Interactive Split Simulator */}
        <div className="mt-12 md:mt-16">
          <HeroConsoleSimulator />
        </div>
      </div>
    </section>
  );
}
