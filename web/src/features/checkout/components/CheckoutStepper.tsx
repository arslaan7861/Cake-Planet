"use client";

import * as React from "react";
import { useCheckout, CheckoutStep } from "../context/CheckoutContext";
import { Check, User, Luggage, CreditCard, ShieldCheck } from "lucide-react";
import { cn } from "cn";
import { useGSAP } from "@gsap/react";
import { gsap, prefersReducedMotion, GSAP_EASING } from "@/lib/motion";

const STEPS = [
  { id: "TRAVELERS" as CheckoutStep, label: "Travelers", icon: User },
  { id: "ADD_ONS" as CheckoutStep, label: "Add-ons & Baggage", icon: Luggage },
  { id: "PAYMENT" as CheckoutStep, label: "Payment", icon: CreditCard },
  { id: "CONFIRMED" as const, label: "Confirmed", icon: ShieldCheck },
];

export function CheckoutStepper() {
  const { currentStep, goToStep } = useCheckout();
  const progressBarRef = React.useRef<HTMLDivElement>(null);

  const currentIndex = STEPS.findIndex((s) => s.id === currentStep);
  const activeIndex = currentIndex === -1 ? 0 : currentIndex;
  const progressPercent = (activeIndex / (STEPS.length - 1)) * 100;

  useGSAP(() => {
    if (!progressBarRef.current) return;
    if (prefersReducedMotion()) {
      gsap.set(progressBarRef.current, { width: `${progressPercent}%` });
      return;
    }
    gsap.to(progressBarRef.current, {
      width: `${progressPercent}%`,
      duration: 0.45,
      ease: GSAP_EASING.smooth,
    });
  }, [progressPercent]);

  return (
    <div className="bg-card rounded-2xl border border-border/80 p-4 sm:p-5 shadow-xs mb-6">
      <div className="relative flex items-center justify-between">
        {/* Background Track */}
        <div className="absolute left-6 right-6 top-5 -translate-y-1/2 h-1 bg-muted rounded-full z-0" />

        {/* Animated Active Progress Line */}
        <div
          ref={progressBarRef}
          className="absolute left-6 top-5 -translate-y-1/2 h-1 bg-primary rounded-full z-0 origin-left"
          style={{ width: `${progressPercent}%` }}
        />

        {/* Step Nodes */}
        {STEPS.map((step, index) => {
          const isCompleted = index < activeIndex;
          const isCurrent = index === activeIndex;
          const Icon = step.icon;

          return (
            <div
              key={step.id}
              className="relative z-10 flex flex-col items-center gap-2 group select-none"
            >
              <button
                type="button"
                disabled={!isCompleted || step.id === "CONFIRMED"}
                onClick={() => {
                  if (isCompleted && step.id !== "CONFIRMED") {
                    goToStep(step.id);
                  }
                }}
                className={cn(
                  "size-10 rounded-2xl flex items-center justify-center font-heading font-bold text-xs border-2 transition-all duration-300",
                  isCompleted
                    ? "bg-primary border-primary text-primary-foreground shadow-xs cursor-pointer hover:scale-105 active:scale-95"
                    : isCurrent
                    ? "bg-card border-primary text-primary shadow-xs ring-4 ring-primary/15"
                    : "bg-muted/60 border-border text-muted-foreground opacity-70"
                )}
                title={
                  isCompleted ? `Return to ${step.label}` : step.label
                }
              >
                {isCompleted ? (
                  <Check className="size-4 stroke-[3]" />
                ) : (
                  <Icon className="size-4" />
                )}
              </button>

              <span
                className={cn(
                  "text-[11px] font-heading font-semibold text-center whitespace-nowrap transition-colors",
                  isCurrent
                    ? "text-primary font-bold"
                    : isCompleted
                    ? "text-foreground font-medium"
                    : "text-muted-foreground"
                )}
              >
                <span className="hidden sm:inline">{step.label}</span>
                <span className="sm:hidden">{step.label.split(" ")[0]}</span>
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
