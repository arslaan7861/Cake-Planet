# Performant & Server-Safe Animation Policy

All animations in `web/` must preserve **Server Component rendering**, fast **LCP (Largest Contentful Paint)**, low **INP**, and zero **CLS**.

## 1. Never Add `"use client"` to Pages Just for Animation
- `page.tsx` files and content/product card components must stay **Server Components** whenever they do not require interactive React state or event handlers.
- Animate either via:
  1. Pure CSS / Tailwind transitions (`transition-transform`, `transition-opacity`, `tw-animate-css`).
  2. Class-based hooks (`.gsap-reveal`, `.gsap-stagger`) driven by a single lazy-loaded `"use client"` `<GSAPAnimator />` in the layout (`next/dynamic` with `{ ssr: false }`).
  3. Thin `"use client"` boundary wrappers (`GSAPScrollReveal`, `GSAPStaggerGroup`, `GSAPFadeIn` in `web/src/components/motion/`) receiving Server Components as `children`.

## 2. 3-Tier Animation Budget
| Surface | Allowed Approach | Forbidden |
| :--- | :--- | :--- |
| **Above the fold** (Navbar, Hero `<h1>`, Hero image) | Immediate SSR render (`opacity: 1`), subtle CSS transitions only | Hiding LCP elements at `opacity: 0` or blocking initial paint on GSAP |
| **Micro-interactions** (Hovers, buttons, dropdowns, modals) | Pure CSS (`transform`, `opacity`) | Running GSAP timelines for simple hover/toggle states |
| **Below the fold** (Section reveals, product grids) | Lazy-loaded `<GSAPAnimator />` / `ScrollTrigger.batch()` | Putting `"use client"` on the whole page or creating dozens of individual `ScrollTrigger` instances |

## 3. Mandatory GSAP Safety Rules
- **GPU-composited properties only:** Animate `transform` (`x`, `y`, `scale`, `rotate`), `opacity`, or `clip-path`. Never animate `width`, `height`, `top`, `left`, `margin`, or `padding`.
- **Clean up inline styles:** Always set `clearProps: "transform,opacity"` so GSAP does not break `position: sticky`, `fixed` modals, or CSS hover transforms.
- **Route-change cleanup:** Use `useGSAP(..., { dependencies: [pathname], revertOnUpdate: true })` so client-side Next.js navigation cleans up old `ScrollTrigger` instances.
- **Reduced motion:** Always respect `prefersReducedMotion()` (`prefers-reduced-motion: reduce`).
