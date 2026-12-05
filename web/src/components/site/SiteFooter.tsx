import React from "react";
import { Cpu, ShieldCheck, Zap } from "lucide-react";

export function SiteFooter() {
  return (
    <footer className="border-t border-border/80 bg-card/30 backdrop-blur-md text-foreground transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-3 md:col-span-1">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-indigo-600/15 border border-indigo-500/30 flex items-center justify-center text-indigo-600 dark:text-cyan-400">
                <Cpu className="w-4 h-4" />
              </div>
              <span className="font-mono font-bold text-base tracking-tight">
                Kore<span className="text-indigo-600 dark:text-cyan-400">OS</span>
              </span>
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed">
              The self-organizing business operating system powered by the Orca autonomous agent. Model, connect, and automate any entity.
            </p>
            <div className="flex items-center gap-2 text-xs font-mono text-emerald-600 dark:text-emerald-400 pt-1">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              All Systems Operational
            </div>
          </div>

          <div className="space-y-2">
            <h4 className="text-xs font-mono uppercase tracking-wider text-muted-foreground font-semibold">Engine & Architecture</h4>
            <ul className="space-y-1.5 text-xs text-muted-foreground">
              <li><a href="#operational-orbit" className="hover:text-foreground">Orca Orchestrator</a></li>
              <li><a href="#entity-plane" className="hover:text-foreground">Schema-Agnostic Entities</a></li>
              <li><a href="#enterprise" className="hover:text-foreground">Model Context Protocol (MCP)</a></li>
              <li><a href="#enterprise" className="hover:text-foreground">Redis SSE Streaming Bus</a></li>
            </ul>
          </div>

          <div className="space-y-2">
            <h4 className="text-xs font-mono uppercase tracking-wider text-muted-foreground font-semibold">Security & Compliance</h4>
            <ul className="space-y-1.5 text-xs text-muted-foreground">
              <li className="flex items-center gap-1.5"><ShieldCheck className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" /> 100% Core SDK Isolation</li>
              <li className="flex items-center gap-1.5"><Zap className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" /> Zero SQL Injection Plane</li>
              <li>Human-in-the-Loop Review Gates</li>
              <li>Cryptographic Audit Trail</li>
            </ul>
          </div>

          <div className="space-y-2">
            <h4 className="text-xs font-mono uppercase tracking-wider text-muted-foreground font-semibold">Company</h4>
            <ul className="space-y-1.5 text-xs text-muted-foreground">
              <li><a href="#pricing" className="hover:text-foreground">Deployment Pricing</a></li>
              <li><a href="#playground" className="hover:text-foreground">Artifact Playground</a></li>
              <li>Documentation (v2.4)</li>
              <li>Privacy & Enterprise Terms</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-border/40 flex flex-col sm:flex-row items-center justify-between text-xs text-muted-foreground gap-4">
          <p>© {new Date().getFullYear()} KoreOS Technologies Inc. Powered by Orca Autonomous Agent.</p>
          <p className="font-mono text-[11px]">Strict ACID Modularity • Core Domain Agnostic</p>
        </div>
      </div>
    </footer>
  );
}
