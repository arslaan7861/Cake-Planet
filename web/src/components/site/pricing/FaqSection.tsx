"use client";

import React, { useState } from "react";
import { ChevronDown, HelpCircle } from "lucide-react";

interface FaqItem {
  question: string;
  answer: string;
}

const FAQS: FaqItem[] = [
  {
    question: "What makes KoreOS different from an AI-wrapped CRM like HubSpot Breeze or Salesforce Agentforce?",
    answer:
      "Legacy CRMs are constrained by rigid relational tables and static form inputs. KoreOS is a schema-agnostic operating system where operational data lives as dynamic, self-healing entities. Powered by Orca, it decomposes complex multi-department goals into subagents with conversational ambiguity resolution, rather than just filling out form fields.",
  },
  {
    question: "How does the Model Context Protocol (MCP) work inside KoreOS?",
    answer:
      "KoreOS implements native MCP clients. Inbound emails from Gmail sync directly to entity records. When Orca executes tasks, it can draft contextual email replies, verify Google Calendar slots, and query external SQL databases through standardized MCP connectors without custom webhook plumbing.",
  },
  {
    question: "Can Orca make dangerous bulk changes to my company's data without permission?",
    answer:
      "No. KoreOS enforces strict Human-in-the-Loop review gates. High-stakes mutations—such as contract changes, bulk deletions, or financial commitments—trigger interactive confirmation cards requiring an explicit operator sign-off before committing to the ledger.",
  },
  {
    question: "How does the Orca Core SDK stay isolated and secure?",
    answer:
      "The src/orca/core/ SDK is 100% database-free and domain-agnostic. It contains zero imports of PostgreSQL or ORM drivers. State checkpointing is handled via an injected BaseCheckpointSaver, ensuring your enterprise database credentials never touch the reasoning engine.",
  },
];

export function FaqSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section className="py-20 md:py-24 border-t border-border/60 bg-muted/10 relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="text-center space-y-2">
          <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-indigo-600 dark:text-cyan-400 font-semibold">
            <HelpCircle className="w-3.5 h-3.5" /> Frequently Answered Questions
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground font-sans">
            Everything You Need to Know
          </h2>
        </div>

        <div className="space-y-3">
          {FAQS.map((faq, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={idx}
                className="rounded-2xl border border-border/80 bg-card/80 backdrop-blur-md overflow-hidden transition-all duration-200"
              >
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  className="w-full p-5 text-left flex items-center justify-between gap-4 font-semibold text-sm text-foreground hover:bg-muted/30 transition-colors"
                >
                  <span>{faq.question}</span>
                  <ChevronDown
                    className={`w-4 h-4 text-muted-foreground shrink-0 transition-transform duration-200 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-5 pb-5 pt-1 text-xs text-muted-foreground leading-relaxed border-t border-border/40 font-sans">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
