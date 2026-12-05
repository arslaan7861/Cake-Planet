import React from "react";
import { RouteFaqInfo } from "@/features/flights";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { HelpCircle, CheckCircle2, ShieldCheck } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface RouteFaqSectionProps {
  faqs: RouteFaqInfo[];
  fromCity: string;
  toCity: string;
}

export function RouteFaqSection({ faqs, fromCity, toCity }: RouteFaqSectionProps) {
  return (
    <div className="bg-card rounded-2xl border border-border/80 p-5 sm:p-7 space-y-6 shadow-xs">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-border/80 pb-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <h3 className="font-heading font-extrabold text-xl text-foreground flex items-center gap-2">
              <HelpCircle className="size-5 text-primary" />
              Frequently Asked Route Questions
            </h3>
          </div>
          <p className="text-xs text-muted-foreground">
            Essential travel intelligence, baggage policies, and booking tips for flights from {fromCity} to {toCity}.
          </p>
        </div>

        <Badge variant="outline" className="text-[11px] font-mono font-bold text-eco-green bg-eco-green/10 border-eco-green/30 self-start sm:self-auto">
          <ShieldCheck className="size-3 mr-1" /> Live Verified Data
        </Badge>
      </div>

      <Accordion className="w-full space-y-3">
        {faqs.map((faq, i) => (
          <AccordionItem
            key={i}
            value={`faq-${i}`}
            className="border border-border/70 rounded-xl px-4 bg-background/60 hover:border-border transition-colors data-[state=open]:border-primary/40 data-[state=open]:bg-background"
          >
            <AccordionTrigger className="font-heading font-bold text-sm sm:text-base text-foreground hover:no-underline py-4 text-left">
              {faq.question}
            </AccordionTrigger>
            <AccordionContent className="text-xs sm:text-sm text-muted-foreground leading-relaxed pb-4 pt-1 border-t border-border/40">
              <div className="flex items-start gap-2 pt-1">
                <CheckCircle2 className="size-4 text-eco-green shrink-0 mt-0.5" />
                <span>{faq.answer}</span>
              </div>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
}

