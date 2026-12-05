"use client";

import { cn } from "cn";

export type TripType = "roundtrip" | "oneway" | "multicity";

interface TripTypeSelectorProps {
  value: TripType;
  onChange: (type: TripType) => void;
}

export function TripTypeSelector({ value, onChange }: TripTypeSelectorProps) {
  const options: { label: string; value: TripType }[] = [
    { label: "Round trip", value: "roundtrip" },
    { label: "One way", value: "oneway" },
    { label: "Multi-city", value: "multicity" },
  ];

  return (
    <div className="inline-flex p-1 bg-brand-navy/60 backdrop-blur-xs rounded-full border border-white/10 text-xs font-semibold">
      {options.map((opt) => {
        const isActive = value === opt.value;
        return (
          <button
            key={opt.value}
            type="button"
            onClick={() => onChange(opt.value)}
            className={cn(
              "px-3.5 py-1 rounded-full transition-all duration-150 cursor-pointer",
              isActive
                ? "bg-white text-brand-navy shadow-xs font-bold"
                : "text-white/80 hover:text-white hover:bg-white/10"
            )}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}
