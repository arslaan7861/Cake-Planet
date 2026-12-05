"use client";

import React from "react";
import { FileSpreadsheet, Bot, Send, BarChart2, ArrowRight } from "lucide-react";

export interface Chapter {
  id: number;
  title: string;
  tagline: string;
  description: string;
  metric: string;
}

export const CHAPTERS: Chapter[] = [
  {
    id: 0,
    title: "Chapter 1: Ingest & Model",
    tagline: "Unstructured Data to Relational Entities",
    description: "Inbound emails, vendor PDFs, and chat requests stream directly into living schema-agnostic entity records without database migrations.",
    metric: "0 Schema Changes Needed",
  },
  {
    id: 1,
    title: "Chapter 2: Autonomous Orchestration",
    tagline: "Orca Executive Subagent Delegation",
    description: "Orca decomposes complex requests into specialized worker subagents, gracefully resolving conversational ambiguities before proceeding.",
    metric: "Conversational Clarification Gate",
  },
  {
    id: 2,
    title: "Chapter 3: Two-Way Execution",
    tagline: "Native Model Context Protocol (MCP)",
    description: "Execute external actions safely: draft verified Gmail responses, book Google Calendar meetings, and mutate inventory ledgers in real time.",
    metric: "Full MCP Tool Surface",
  },
  {
    id: 3,
    title: "Chapter 4: Autonomous Intelligence",
    tagline: "Self-Synthesizing BI Dashboards",
    description: "No manual pivot tables. Orca computes multidimensional analytics and renders interactive visual scorecards and checklists directly in view.",
    metric: "Instant Dynamic Materialization",
  },
];

interface OrbitChapterCardsProps {
  activeChapter: number;
  onSelectChapter: (id: number) => void;
}

export function OrbitChapterCards({ activeChapter, onSelectChapter }: OrbitChapterCardsProps) {
  return (
    <div className="space-y-3">
      {CHAPTERS.map((chapter) => {
        const isActive = activeChapter === chapter.id;
        return (
          <div
            key={chapter.id}
            onClick={() => onSelectChapter(chapter.id)}
            className={`p-4 rounded-xl border transition-all duration-300 cursor-pointer ${
              isActive
                ? "border-indigo-500/70 dark:border-cyan-400/80 bg-card/90 shadow-md ring-1 ring-indigo-500/30"
                : "border-border/60 bg-card/40 hover:border-border hover:bg-card/70 opacity-70"
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-mono uppercase tracking-wider text-indigo-600 dark:text-cyan-400 font-semibold">
                {chapter.title}
              </span>
              <span className="text-[10px] font-mono text-muted-foreground bg-muted px-2 py-0.5 rounded">
                {chapter.metric}
              </span>
            </div>
            <h3 className="text-sm font-bold text-foreground mt-1">{chapter.tagline}</h3>
            <p className="text-xs text-muted-foreground mt-1.5 leading-relaxed">
              {chapter.description}
            </p>
          </div>
        );
      })}
    </div>
  );
}
