"use client";

import React, { useState } from "react";
import { Layers, Database, ArrowRight, ShieldCheck, Zap } from "lucide-react";

interface NodeData {
  id: string;
  name: string;
  type: string;
  status: string;
  fields: { key: string; value: string }[];
}

const NODES: NodeData[] = [
  {
    id: "client",
    name: "Client: Northstar Global",
    type: "Account Entity",
    status: "Active Tier 1",
    fields: [
      { key: "ARR Value", value: "$450,000 / year" },
      { key: "Lead Source", value: "Gmail MCP Inbound" },
      { key: "Health Score", value: "98% (Optimal)" },
    ],
  },
  {
    id: "deal",
    name: "Deal: Enterprise Expansion",
    type: "Pipeline Entity",
    status: "Negotiation",
    fields: [
      { key: "Contract Term", value: "24 Months" },
      { key: "Subagent Assigned", value: "Orca-DealsSpecialist" },
      { key: "Payment Terms", value: "Net 30" },
    ],
  },
  {
    id: "batch",
    name: "Supply Run: Batch #401",
    type: "Inventory Entity",
    status: "Manufacturing",
    fields: [
      { key: "Units Ordered", value: "1,500 Units" },
      { key: "Factory Dispatch", value: "Next Monday" },
      { key: "QC Status", value: "Passed Gate A" },
    ],
  },
];

export function EntityGraphVisual() {
  const [selectedNode, setSelectedNode] = useState<NodeData>(NODES[0]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
      {/* Left 7 Columns: Node Graph Visualizer */}
      <div className="lg:col-span-7 rounded-2xl border border-border/80 bg-card/60 backdrop-blur-xl p-6 flex flex-col justify-between shadow-xl">
        <div className="flex items-center justify-between border-b border-border/60 pb-3">
          <span className="text-xs font-mono text-muted-foreground flex items-center gap-1.5">
            <Layers className="w-3.5 h-3.5 text-indigo-500" /> Dynamic Relational Graph
          </span>
          <span className="text-[10px] font-mono text-indigo-600 dark:text-cyan-400">Click node to inspect</span>
        </div>

        {/* Visual Connected Nodes */}
        <div className="py-6 space-y-4">
          {NODES.map((node) => {
            const isSelected = selectedNode.id === node.id;
            return (
              <div
                key={node.id}
                onClick={() => setSelectedNode(node)}
                className={`p-3.5 rounded-xl border transition-all duration-200 cursor-pointer flex items-center justify-between ${
                  isSelected
                    ? "border-indigo-500 dark:border-cyan-400 bg-background shadow-md scale-[1.01]"
                    : "border-border/60 bg-muted/30 hover:border-border hover:bg-muted/50"
                }`}
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`w-8 h-8 rounded-lg flex items-center justify-center font-mono text-xs font-bold ${
                      isSelected ? "bg-indigo-600 text-white dark:bg-cyan-400 dark:text-slate-900" : "bg-muted text-muted-foreground"
                    }`}
                  >
                    E
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-foreground">{node.name}</div>
                    <div className="text-[10px] font-mono text-muted-foreground">{node.type}</div>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30">
                    {node.status}
                  </span>
                  <ArrowRight className="w-3.5 h-3.5 text-muted-foreground" />
                </div>
              </div>
            );
          })}
        </div>

        <div className="text-[11px] font-mono text-muted-foreground pt-3 border-t border-border/40 flex items-center justify-between">
          <span>Relational Integrity: Self-Healing</span>
          <span className="text-emerald-600 dark:text-emerald-400 font-semibold">Zero Foreign Key Lockups</span>
        </div>
      </div>

      {/* Right 5 Columns: Dynamic Schema Inspector */}
      <div className="lg:col-span-5 rounded-2xl border border-border/80 bg-card/80 backdrop-blur-xl p-6 shadow-xl flex flex-col justify-between">
        <div className="space-y-4">
          <div className="flex items-center justify-between border-b border-border/60 pb-3">
            <span className="text-xs font-mono text-indigo-600 dark:text-cyan-400 font-semibold flex items-center gap-1.5">
              <Database className="w-3.5 h-3.5" /> Schema Inspector
            </span>
            <span className="text-[10px] font-mono text-muted-foreground">JSON Schema V2</span>
          </div>

          <div className="space-y-1">
            <div className="text-xs font-bold text-foreground">{selectedNode.name}</div>
            <div className="text-[11px] font-mono text-muted-foreground">Entity Type: {selectedNode.type}</div>
          </div>

          <div className="space-y-2 pt-2">
            <span className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground">Dynamic Attributes</span>
            <div className="space-y-1.5">
              {selectedNode.fields.map((f, i) => (
                <div key={i} className="p-2 rounded-lg bg-background border border-border/50 flex items-center justify-between text-xs">
                  <span className="font-mono text-muted-foreground text-[11px]">{f.key}</span>
                  <span className="font-semibold text-foreground text-[11px]">{f.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-4 p-2.5 rounded-lg border border-indigo-500/30 bg-indigo-500/5 text-[11px] font-mono text-indigo-600 dark:text-cyan-400 flex items-center gap-1.5">
          <Zap className="w-3.5 h-3.5 shrink-0" />
          <span>New entity types can be introduced via prompt in natural language.</span>
        </div>
      </div>
    </div>
  );
}
