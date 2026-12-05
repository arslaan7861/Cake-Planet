# ShadCN 3-Layer Hierarchical Component Styling Specification

## 1. Executive Summary & Purpose

This document defines the **3-Layer Component Architecture** for in-browser tenant workspaces and full-stack autonomous agents in the KoreOS ecosystem.

When autonomous AI agents generate user applications, raw ShadCN components can cause two failure modes:
1. **Accidental Fragility**: If an agent directly modifies component internals, it risks breaking Radix UI bindings, focus traps, ARIA attributes, and Shadow DOM portal containment.
2. **Repetitive Token Bloat & Inconsistency**: If aesthetic styles are hardcoded inside components, the agent must pass dozens of Tailwind classes on every single JSX invocation across every route to achieve brand cohesion.

The **3-Layer Styling Architecture** resolves this by separating component concerns into three distinct layers.

---

## 2. The 3 Architectural Layers

```
┌────────────────────────────────────────────────────────────────────────┐
│ Layer 1: Structural / Functional Core (Immutable & Read-Only)          │
│ • Component logic, Radix UI bindings, Shadow DOM portal scoping       │
│ • Viewport translations, focus guards, pointer events, ARIA contracts  │
│ • File location: frontend/components/ui/*.tsx                          │
├────────────────────────────────────────────────────────────────────────┤
│ Layer 2: App Brand Theme Layer (Agent-Configured per Tenant App)       │
│ • Aesthetic defaults: backgrounds, borders, padding, typography, radii │
│ • Variant definitions (default, secondary, outline, destructive, etc.) │
│ • File location: frontend/components/theme/*.theme.ts                  │
├────────────────────────────────────────────────────────────────────────┤
│ Layer 3: Call-Site Overrides (One-Off Usage Exceptions)                │
│ • Local inline utility classes passed via className prop               │
│ • Merged dynamically via cn(L1_FUNCTIONAL, L2_THEME, L3_OVERRIDE)      │
└────────────────────────────────────────────────────────────────────────┘
```

---

## 3. Directory Layout Specification

Every tenant application workspace adheres to this layout:

```
frontend/
├── app/                              # Virtual App Router (pages & layouts)
│   ├── layout.tsx
│   ├── page.tsx
│   └── [feature]/page.tsx
├── components/
│   ├── ui/                           # [LAYER 1] READ-ONLY INFRASTRUCTURE
│   │   ├── alert.tsx
│   │   ├── avatar.tsx
│   │   ├── badge.tsx
│   │   ├── button.tsx
│   │   ├── card.tsx
│   │   ├── dialog.tsx
│   │   ├── input.tsx
│   │   ├── label.tsx
│   │   ├── progress.tsx
│   │   ├── separator.tsx
│   │   ├── switch.tsx
│   │   ├── table.tsx
│   │   ├── tabs.tsx
│   │   └── textarea.tsx
│   └── theme/                        # [LAYER 2] AGENT-EDITABLE THEMES
│       ├── alert.theme.ts
│       ├── avatar.theme.ts
│       ├── badge.theme.ts
│       ├── button.theme.ts
│       ├── card.theme.ts
│       ├── dialog.theme.ts
│       ├── input.theme.ts
│       ├── label.theme.ts
│       ├── progress.theme.ts
│       ├── separator.theme.ts
│       ├── switch.theme.ts
│       ├── table.theme.ts
│       ├── tabs.theme.ts
│       └── textarea.theme.ts
└── lib/
    └── utils.ts                      # Unified cn(...) utility
```

---

## 4. Layer Implementation Contracts

### Layer 1: Functional Core Example (`button.tsx`)
```tsx
import * as React from "react";
import { cn } from "@/lib/utils";
import { buttonTheme } from "@/components/theme/button.theme";

// Structural requirements that must NEVER break
const BUTTON_FUNCTIONAL_CLASSES =
  "inline-flex items-center justify-center whitespace-nowrap cursor-pointer disabled:pointer-events-none disabled:opacity-50 select-none";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: keyof typeof buttonTheme.variants;
  size?: keyof typeof buttonTheme.sizes;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "default", size = "default", ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          BUTTON_FUNCTIONAL_CLASSES,
          buttonTheme.base,
          buttonTheme.variants[variant] || buttonTheme.variants.default,
          buttonTheme.sizes[size] || buttonTheme.sizes.default,
          className
        )}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";
```

### Layer 2: Theme Definition Example (`button.theme.ts`)
```typescript
export const buttonTheme = {
  base: "rounded-lg text-xs font-semibold transition-all shadow-xs active:scale-[0.98]",
  variants: {
    default: "bg-stone-900 text-white hover:bg-stone-800",
    secondary: "bg-stone-100 text-stone-900 hover:bg-stone-200/80",
    outline: "border border-stone-200 bg-white text-stone-700 hover:bg-stone-50",
    amber: "bg-amber-600 text-white hover:bg-amber-700",
    blue: "bg-blue-600 text-white hover:bg-blue-700",
    destructive: "bg-rose-600 text-white hover:bg-rose-700",
  },
  sizes: {
    default: "h-9 px-4 py-2",
    sm: "h-7 px-3 text-[11px] rounded-md",
    lg: "h-11 px-6 text-sm rounded-xl",
  },
};
```

### Layer 3: Call-Site Usage Example
```tsx
// Uses default tenant theme automatically
<Button>Save Order</Button>

// Specific override: Layer 3 overrides background and width, Layer 1 keeps centering
<Button variant="destructive" className="w-full shadow-lg">
  Cancel Commission
</Button>
```

---

## 5. Rules for AI Tenant-Builder Agents

1. **Never edit `frontend/components/ui/`**: Treat `components/ui/` as a read-only SDK library.
2. **Brand Customization Happens in `frontend/components/theme/`**: When a tenant requests a custom brand (e.g. dark aesthetic, warm bakery, minimalist monochrome), configure `components/theme/*.theme.ts` during initialization.
3. **Use Semantic Props First**: Prefer `<Button variant="outline" size="sm">` before reaching for `className` overrides.
4. **Reserve `className` for Contextual Nuance**: Use Layer 3 overrides only for grid placement, margins, flex sizing, or rare localized exceptions.
5. **ACID Module Ceiling**: Every custom file must remain under 200 physical lines.
