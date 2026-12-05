"use client";

import { Checkbox } from "@/components/ui/checkbox";

interface SearchOptionsProps {
  directOnly: boolean;
  onDirectOnlyChange: (directOnly: boolean) => void;
}

export function SearchOptions({ directOnly, onDirectOnlyChange }: SearchOptionsProps) {
  return (
    <div className="flex items-center gap-6 text-xs text-white/90 font-medium">
      <label className="flex items-center gap-2 cursor-pointer select-none">
        <Checkbox
          checked={directOnly}
          onCheckedChange={(checked) => onDirectOnlyChange(Boolean(checked))}
          className="bg-white/20 border-white/40 data-[state=checked]:bg-primary data-[state=checked]:border-primary"
        />
        <span>Direct flights only</span>
      </label>
    </div>
  );
}
