---
name: shadcn-destyle-and-restyle
description: Standard operating procedure for adding a new Shadcn UI component, stripping out all pre-baked default styling (neutral zincs, boxy borders, generic shadows), and restyling it to match Cake Planet's editorial artisanal design system.
---

# Shadcn Component De-Style & Restyle Runbook

When installing or creating any new Shadcn UI component (e.g. `npx shadcn@latest add <component>`), agents and developers **must** execute this two-stage procedure before using it in the application.

---

## Stage 1: The De-Styling Audit (Strip Down to Behavioral Primitives)

Shadcn components arrive with generic, dark-mode neutral classes (`bg-zinc-900`, `text-slate-500`, `border-border`, `shadow-xs`, `rounded-md`). These must be systematically removed.

### 1. Remove Prohibited Classes:
- ❌ **Neutral Grays**: `bg-zinc-*`, `bg-slate-*`, `bg-gray-*`, `text-muted-foreground`, `bg-muted`.
- ❌ **Hardcoded Borders & Radiuses**: `rounded-md`, `rounded-lg`, `border-border`, `border-input`.
- ❌ **Generic Shadows**: `shadow-xs`, `shadow-sm`, `shadow-md`, `shadow-2xl`.
- ❌ **Third-Party Theme Overrides**: `dark:hover:bg-*`, `bg-brand-*`, `bg-deal-*`, `bg-eco-*`.

### 2. Strictly Retain All Behavioral & Accessible Primitives:
- ✅ **Layout Structure**: `flex`, `grid`, `inline-flex`, `items-center`, `justify-center`, `relative`, `absolute`.
- ✅ **Accessibility & Keyboard Focus**: `focus-visible:outline-none`, `disabled:pointer-events-none`, `disabled:opacity-50`, `aria-expanded`, `aria-invalid`.
- ✅ **Component Primitives**: Base-UI or Radix roots (`DialogPrimitive.Root`, `PopoverPrimitive.Portal`, `ButtonPrimitive`, etc.).
- ✅ **Slots & Class Merging**: `data-slot="..."`, `className={cn(..., className)}`, `forwardRef`.

---

## Stage 2: Restyle Using Cake Planet Design Tokens

Apply Cake Planet's Haute Pâtisserie & Global Gifting design tokens:

### 1. Color Palette Tokens:
- **Surface / Background**:
  - `bg-surface` (`#FDF9F1` Vanilla Cream)
  - `bg-surface-container` (`#F1EDE6`)
  - `bg-surface-container-low` (`#F7F3EB`)
  - `bg-surface-container-high` (`#ECE8E0`)
  - `bg-surface-container-lowest` (`#FFFFFF` Pure White)
- **Primary (Velvet Berry)**:
  - `bg-primary` (`#971739`), `text-on-primary` (`#FFFFFF`)
  - `bg-primary-container` (`#B8324F`)
  - `bg-primary-fixed` (`#FFD9DC`)
- **Secondary (100% Eggless Dietary Green)**:
  - `bg-secondary` (`#3C6848`), `text-white`
  - `bg-secondary-container` (`#BDEEC6`), `text-on-secondary-container` (`#244F32`)
- **Tertiary (Artisan Honey Gold)**:
  - `text-tertiary` (`#664800`), `bg-tertiary-fixed` (`#FFDEA8`)
- **Text & Outlines**:
  - `text-on-surface` (`#1C1C17` Dark Cocoa Truffle)
  - `text-on-surface-variant` (`#584143`)
  - `border-outline` (`#8B7073`), `border-outline-variant` (`#DFBFC1`)

### 2. Typography Rules:
- **Headings & Serif Labels**: `font-serif` (Playfair Display)
- **Body, Inputs & Micro-Controls**: `font-sans` (Plus Jakarta Sans)
- **Action Buttons & Badges**: `font-bold uppercase tracking-wider text-xs`

### 3. Radiuses & Elevation:
- **Pills**: `rounded-full` (Buttons, badges, filter chips, search bars).
- **Cards & Vitrines**: `rounded-3xl` (24px - 28px) or Arched (`rounded-t-full rounded-b-2xl`).
- **Input Fields**: `rounded-xl` or `rounded-full`.
- **Soft Shadows**: `shadow-[0_4px_20px_rgba(42,30,23,0.06)]` (Warm cocoa shadow, never cold black/gray).

---

## Reference Examples

### Button Component (`web/src/components/ui/button.tsx`)
```tsx
const buttonVariants = cva(
  "inline-flex items-center justify-center font-bold tracking-wider uppercase transition-all duration-200 outline-none select-none disabled:pointer-events-none disabled:opacity-50 active:scale-[0.98]",
  {
    variants: {
      variant: {
        default: "bg-primary hover:bg-primary-container text-on-primary rounded-full shadow-sm",
        secondary: "bg-secondary text-white rounded-full hover:bg-secondary/90",
        outline: "border border-outline-variant bg-surface-container-lowest hover:border-primary text-on-surface hover:text-primary rounded-full",
        ghost: "hover:bg-surface-container text-on-surface-variant hover:text-primary",
        pill: "bg-surface-container-lowest border border-outline-variant hover:border-primary text-primary rounded-full",
      },
      size: {
        default: "h-11 px-6 text-xs",
        sm: "h-9 px-4 text-[11px]",
        lg: "h-13 px-8 text-sm",
        icon: "h-10 w-10 rounded-full",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);
```

### Dialog Component (`web/src/components/ui/dialog.tsx`)
```tsx
// Backdrop
<DialogPrimitive.Backdrop className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm" />

// Content Popup
<DialogPrimitive.Popup className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 w-full max-w-lg rounded-3xl bg-surface-container-lowest p-6 border border-outline-variant shadow-2xl outline-none" />
```

---

## Checklist When Adding Any Component:
- [ ] Ran `shadcn add <name>`
- [ ] Removed all `bg-zinc-*`, `border-border`, and `shadow-xs` classes
- [ ] Confirmed ARIA accessibility and Base-UI primitives are intact
- [ ] Replaced colors with Cake Planet tokens (`bg-primary`, `bg-surface`, `border-outline-variant`)
- [ ] Verified typography uses `font-serif` for titles and `font-sans` for controls
- [ ] Verified roundness uses `rounded-full` for controls and `rounded-2xl`/`rounded-3xl` for surfaces
