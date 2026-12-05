"use client";

import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from "react";
import { BookingResponse } from "../types.checkout";

export type CheckoutStep = "TRAVELERS" | "ADD_ONS" | "PAYMENT";

interface CheckoutContextType {
  booking: BookingResponse | null;
  setBooking: (booking: BookingResponse) => void;
  currentStep: CheckoutStep;
  setCurrentStep: (step: CheckoutStep) => void;
  stepDirection: "next" | "prev";
  goToStep: (step: CheckoutStep, direction?: "next" | "prev") => void;
  goToNextStep: () => void;
  goToPreviousStep: () => void;
  isProcessing: boolean;
  setIsProcessing: (is: boolean) => void;
  // Fare Lock Countdown Timer (15 minutes default)
  secondsRemaining: number;
  formattedTimer: string;
  isTimerExpiring: boolean;
  resetTimer: () => void;
  // Add-ons computation
  carbonOffsetEnabled: boolean;
  setCarbonOffsetEnabled: (enabled: boolean) => void;
}

const CheckoutContext = createContext<CheckoutContextType | undefined>(
  undefined
);

const STEP_ORDER: CheckoutStep[] = ["TRAVELERS", "ADD_ONS", "PAYMENT"];
const FARE_LOCK_INITIAL_SECONDS = 15 * 60; // 15 minutes

export function CheckoutProvider({
  children,
  initialBooking,
}: {
  children: ReactNode;
  initialBooking: BookingResponse | null;
}) {
  const [booking, setBooking] = useState<BookingResponse | null>(initialBooking);
  const [currentStep, setCurrentStep] = useState<CheckoutStep>("TRAVELERS");
  const [stepDirection, setStepDirection] = useState<"next" | "prev">("next");
  const [isProcessing, setIsProcessing] = useState(false);
  const [secondsRemaining, setSecondsRemaining] = useState(
    FARE_LOCK_INITIAL_SECONDS
  );
  const [carbonOffsetEnabled, setCarbonOffsetEnabled] = useState(true);

  // Live Fare Lock Countdown Timer
  useEffect(() => {
    const timer = setInterval(() => {
      setSecondsRemaining((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const minutes = Math.floor(secondsRemaining / 60);
  const seconds = secondsRemaining % 60;
  const formattedTimer = `${minutes.toString().padStart(2, "0")}:${seconds
    .toString()
    .padStart(2, "0")}`;
  const isTimerExpiring = secondsRemaining < 3 * 60; // Under 3 mins

  const resetTimer = () => {
    setSecondsRemaining(FARE_LOCK_INITIAL_SECONDS);
  };

  const goToStep = (step: CheckoutStep, direction?: "next" | "prev") => {
    if (direction) {
      setStepDirection(direction);
    } else {
      const currentIndex = STEP_ORDER.indexOf(currentStep);
      const targetIndex = STEP_ORDER.indexOf(step);
      setStepDirection(targetIndex >= currentIndex ? "next" : "prev");
    }
    setCurrentStep(step);
  };

  const goToNextStep = () => {
    const currentIndex = STEP_ORDER.indexOf(currentStep);
    if (currentIndex < STEP_ORDER.length - 1) {
      goToStep(STEP_ORDER[currentIndex + 1], "next");
    }
  };

  const goToPreviousStep = () => {
    const currentIndex = STEP_ORDER.indexOf(currentStep);
    if (currentIndex > 0) {
      goToStep(STEP_ORDER[currentIndex - 1], "prev");
    }
  };

  return (
    <CheckoutContext.Provider
      value={{
        booking,
        setBooking,
        currentStep,
        setCurrentStep,
        stepDirection,
        goToStep,
        goToNextStep,
        goToPreviousStep,
        isProcessing,
        setIsProcessing,
        secondsRemaining,
        formattedTimer,
        isTimerExpiring,
        resetTimer,
        carbonOffsetEnabled,
        setCarbonOffsetEnabled,
      }}
    >
      {children}
    </CheckoutContext.Provider>
  );
}

export function useCheckout() {
  const context = useContext(CheckoutContext);
  if (!context) {
    throw new Error("useCheckout must be used within a CheckoutProvider");
  }
  return context;
}
