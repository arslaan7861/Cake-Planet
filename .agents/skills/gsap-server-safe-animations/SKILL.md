---
name: gsap-server-safe-animations
description: Standard operating procedure for adding performant, server-safe animations in Cake Planet's Next.js App Router frontend using CSS and lazy-loaded GSAP without turning Server Components into Client Components.
---

# Server-Safe & Performant GSAP Animation Runbook

Follow this procedure whenever adding entrance, scroll, or choreographed animations in `web/`.

---

## Step 1: Choose the Right Tier

1. **Simple hover, focus, active press, or modal/drawer transition?**
   - **Use pure CSS / Tailwind** (`transition-transform`, `duration-200`, `tw-animate-css`). Do **not** import GSAP.
2. **Above-the-fold Hero (`<h1>`, primary CTA, hero image)?**
   - Keep it **immediately visible (`opacity: 1`)** in SSR so LCP is not delayed.
   - If subtle motion is needed, use CSS `@keyframes` on non-blocking decorative elements only.
3. **Below-the-fold scroll reveal or staggered product/card grid?**
   - Use **class-based GSAP** (`.gsap-reveal`, `.gsap-stagger`) via a lazy-loaded `<GSAPAnimator />`, or wrap the section in [`GSAPScrollReveal`](../../../web/src/components/motion/GSAPScrollReveal.tsx) / [`GSAPStaggerGroup`](../../../web/src/components/motion/GSAPStaggerGroup.tsx) while keeping the page and child cards as Server Components.

---

## Step 2: Class-Based Global Animator Pattern (Recommended)

When animating multiple Server Component sections across pages without adding wrapper `<div>`s:

1. Mount one `"use client"` `<GSAPAnimator />` in the layout using `next/dynamic(..., { ssr: false })` so GSAP + `ScrollTrigger` do not block initial hydration.
2. Scope `useGSAP` to `usePathname()` with `revertOnUpdate: true`:
   - Check `prefersReducedMotion()` first and return early.
   - Use `ScrollTrigger.batch(".gsap-stagger", ...)` for card grids instead of per-card `ScrollTrigger` instances.
   - Animate only `transform` (`x`, `y`, `scale`) and `opacity`.
   - Always include `clearProps: "transform,opacity"`.
3. In any Server Component (`page.tsx`, product card, section), simply add `className="gsap-reveal"` or `className="gsap-stagger"` — **never** add `"use client"` to the page.

---

## Step 3: Wrapper Boundary Pattern (For Isolated Sections)

When using `web/src/components/motion/`:
- Pass Server Components as `children` to `GSAPScrollReveal` or `GSAPStaggerGroup` (`itemSelector=".gsap-item"`).
- Do **not** convert the parent `page.tsx` to `"use client"`.

---

## Step 4: Pre-Completion Verification Checklist

- [ ] No `"use client"` added to `page.tsx` or static card components solely for animation.
- [ ] Above-the-fold `<h1>` and hero image render at `opacity: 1` in SSR (no LCP delay).
- [ ] Only GPU-composited properties (`transform`, `opacity`) are animated.
- [ ] `clearProps: "transform,opacity"` is set on GSAP tweens.
- [ ] `prefersReducedMotion()` is respected.
- [ ] `npx tsc --noEmit` and `npx eslint` pass on modified files.
