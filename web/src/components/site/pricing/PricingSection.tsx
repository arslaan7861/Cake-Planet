import React from "react";
import { Check, ArrowRight, Zap, Shield } from "lucide-react";

export function PricingSection() {
  return (
    <section id="pricing" className="py-20 md:py-28 border-t border-border/60 bg-background/50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-indigo-600 dark:text-cyan-400 font-semibold">
            <Zap className="w-3.5 h-3.5" /> Deployment Pricing
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-foreground font-sans">
            Transparent Pricing for Modern Operations
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
            From fast-growing agencies and DTC operators to global enterprises requiring private VPC deployments.
          </p>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto items-stretch">
          {/* Tier 1: Founder & Studio */}
          <div className="p-6 sm:p-8 rounded-3xl border border-border bg-card/70 backdrop-blur-md shadow-lg flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="inline-block px-2.5 py-1 rounded-md text-xs font-mono bg-muted text-muted-foreground">
                Studio
              </div>
              <div>
                <div className="text-3xl sm:text-4xl font-extrabold font-mono text-foreground">$99<span className="text-sm font-normal text-muted-foreground">/mo</span></div>
                <p className="text-xs text-muted-foreground mt-1">For growing teams replacing fragmented CRMs & sheets.</p>
              </div>
              <ul className="space-y-2.5 text-xs text-muted-foreground pt-2">
                <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-emerald-500" /> Unlimited relational entities</li>
                <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-emerald-500" /> Orca Executive Agent supervisor</li>
                <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-emerald-500" /> Gmail & Google Calendar MCP</li>
                <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-emerald-500" /> Dynamic BI dashboard generation</li>
              </ul>
            </div>
            <a
              href="#playground"
              className="w-full py-3 rounded-xl border border-border bg-muted text-foreground text-xs font-semibold text-center hover:bg-card transition-colors block"
            >
              Start Free Trial
            </a>
          </div>

          {/* Tier 2: Scale & Operations (Featured) */}
          <div className="p-6 sm:p-8 rounded-3xl border-2 border-indigo-500 dark:border-cyan-400 bg-card/90 backdrop-blur-xl shadow-2xl flex flex-col justify-between space-y-6 relative">
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-0.5 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider bg-indigo-600 text-white dark:bg-cyan-400 dark:text-slate-900 shadow-sm">
              Most Popular
            </div>
            <div className="space-y-4">
              <div className="inline-block px-2.5 py-1 rounded-md text-xs font-mono bg-indigo-500/10 text-indigo-600 dark:text-cyan-400 font-semibold">
                Scale
              </div>
              <div>
                <div className="text-3xl sm:text-4xl font-extrabold font-mono text-foreground">$499<span className="text-sm font-normal text-muted-foreground">/mo</span></div>
                <p className="text-xs text-muted-foreground mt-1">High-concurrency multi-agent orchestration for operating businesses.</p>
              </div>
              <ul className="space-y-2.5 text-xs text-muted-foreground pt-2">
                <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-emerald-500" /> Up to 25 specialized domain subagents</li>
                <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-emerald-500" /> Custom MCP server integrations (Slack, SQL)</li>
                <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-emerald-500" /> Real-time Redis SSE event streaming</li>
                <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-emerald-500" /> Priority 24/7 technical support</li>
              </ul>
            </div>
            <a
              href="#playground"
              className="w-full py-3 rounded-xl bg-foreground text-background text-xs font-semibold text-center hover:opacity-90 transition-opacity block shadow-md"
            >
              Deploy Scale Tier
            </a>
          </div>

          {/* Tier 3: Enterprise & Private VPC */}
          <div className="p-6 sm:p-8 rounded-3xl border border-border bg-card/70 backdrop-blur-md shadow-lg flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="inline-block px-2.5 py-1 rounded-md text-xs font-mono bg-muted text-muted-foreground">
                Enterprise VPC
              </div>
              <div>
                <div className="text-3xl sm:text-4xl font-extrabold font-mono text-foreground">Custom</div>
                <p className="text-xs text-muted-foreground mt-1">Air-gapped self-hosted deployment with zero credential leakage.</p>
              </div>
              <ul className="space-y-2.5 text-xs text-muted-foreground pt-2">
                <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-emerald-500" /> Dedicated single-tenant AWS/GCP clusters</li>
                <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-emerald-500" /> Custom LLM model weights & local fine-tuning</li>
                <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-emerald-500" /> Enterprise SAML/SSO & SOC2 compliance</li>
                <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-emerald-500" /> Dedicated Solutions Architect</li>
              </ul>
            </div>
            <a
              href="#playground"
              className="w-full py-3 rounded-xl border border-border bg-muted text-foreground text-xs font-semibold text-center hover:bg-card transition-colors block"
            >
              Contact Enterprise
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
