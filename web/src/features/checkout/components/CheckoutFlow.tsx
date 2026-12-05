"use client";

import React, { useRef } from "react";
import { useCheckout } from "../context/CheckoutContext";
import { TravelerForm } from "./TravelerForm";
import { AddOnsForm } from "./AddOnsForm";
import { PaymentForm } from "./PaymentForm";
import { useGSAP } from "@gsap/react";
import { gsap, prefersReducedMotion, GSAP_EASING } from "@/lib/motion";

export function CheckoutFlow() {
  const { currentStep, stepDirection } = useCheckout();
  const flowContainerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!flowContainerRef.current) return;
      if (prefersReducedMotion()) {
        gsap.set(flowContainerRef.current, { opacity: 1, x: 0 });
        return;
      }

      const xOffset = stepDirection === "next" ? 20 : -20;

      gsap.fromTo(
        flowContainerRef.current,
        { opacity: 0, x: xOffset },
        {
          opacity: 1,
          x: 0,
          duration: 0.35,
          ease: GSAP_EASING.snappy,
          clearProps: "transform",
        }
      );
    },
    { dependencies: [currentStep], scope: flowContainerRef }
  );

  return (
    <div ref={flowContainerRef} className="w-full">
      {currentStep === "TRAVELERS" && <TravelerForm />}
      {currentStep === "ADD_ONS" && <AddOnsForm />}
      {currentStep === "PAYMENT" && <PaymentForm />}
    </div>
  );
}
