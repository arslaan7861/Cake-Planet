"use client";

import React from "react";
import { Cpu, FileText, Bot, Send, BarChart3 } from "lucide-react";

interface OrbitHubCanvasProps {
  activeChapter: number; // 0, 1, 2, 3
  onSelectChapter: (idx: number) => void;
}

export function OrbitHubCanvas({ activeChapter, onSelectChapter }: OrbitHubCanvasProps) {
  const nodes = [
    { id: 0, label: "1. Ingest", icon: FileText, x: 200, y: 50 },
    { id: 1, label: "2. Orchestrate", icon: Bot, x: 330, y: 190 },
    { id: 2, label: "3. Execute", icon: Send, x: 200, y: 330 },
    { id: 3, label: "4. Synthesize", icon: BarChart3, x: 70, y: 190 },
  ];

  return (
    <div className="relative w-full max-w-[400px] aspect-square mx-auto flex items-center justify-center p-4">
      {/* Background SVG Orbital Rings and Circuits */}
      <svg className="absolute inset-0 w-full h-full" viewBox="0 0 400 400" fill="none">
        {/* Outer Orbit Path */}
        <circle
          cx="200"
          cy="200"
          r="140"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeDasharray="4 4"
          className="text-border/80"
        />
        {/* Dynamic Connected Circuit Lines to Active Node */}
        {nodes.map((node) => {
          const isActive = activeChapter === node.id;
          return (
            <line
              key={node.id}
              x1="200"
              y1="200"
              x2={node.x}
              y2={node.y}
              stroke="currentColor"
              strokeWidth={isActive ? "2.5" : "1"}
              className={`transition-all duration-300 ${
                isActive ? "text-indigo-600 dark:text-cyan-400 opacity-100" : "text-border/60 opacity-30"
              }`}
            />
          );
        })}
      </svg>

      {/* Central Orca Hub */}
      <div className="relative z-10 w-24 h-24 rounded-full border-2 border-indigo-500/50 bg-card/90 backdrop-blur-xl shadow-xl flex flex-col items-center justify-center text-center p-2 group transition-all duration-300">
        <div className="w-10 h-10 rounded-full bg-indigo-500/15 flex items-center justify-center text-indigo-600 dark:text-cyan-400 group-hover:scale-110 transition-transform">
          <Cpu className="w-5 h-5" />
        </div>
        <span className="text-[11px] font-mono font-bold text-foreground mt-1">ORCA</span>
        <span className="text-[9px] font-mono text-muted-foreground">Executive</span>
        <span className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-emerald-500 animate-ping opacity-75" />
        <span className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-emerald-500" />
      </div>

      {/* 4 Orbital Waypoint Nodes */}
      {nodes.map((node) => {
        const Icon = node.icon;
        const isActive = activeChapter === node.id;
        return (
          <button
            key={node.id}
            type="button"
            onClick={() => onSelectChapter(node.id)}
            style={{
              position: "absolute",
              left: `${(node.x / 400) * 100}%`,
              top: `${(node.y / 400) * 100}%`,
              transform: "translate(-50%, -50%)",
            }}
            className={`z-20 flex items-center gap-2 px-3 py-2 rounded-xl border backdrop-blur-md transition-all duration-300 ${
              isActive
                ? "border-indigo-500 dark:border-cyan-400 bg-card text-foreground shadow-lg scale-105"
                : "border-border/80 bg-card/70 text-muted-foreground hover:text-foreground hover:border-border"
            }`}
          >
            <div
              className={`w-6 h-6 rounded-lg flex items-center justify-center text-xs ${
                isActive
                  ? "bg-indigo-600 text-white dark:bg-cyan-400 dark:text-slate-900"
                  : "bg-muted text-muted-foreground"
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
            </div>
            <span className="text-xs font-mono font-medium hidden sm:inline">{node.label}</span>
          </button>
        );
      })}
    </div>
  );
}
