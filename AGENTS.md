# Cake Planet Monorepo — Agent Index & Standards

Workspace-wide rules, skills, and sub-project entry points for **Cake Planet**.

## Workspace Rules (`.agents/rules/`)
- [`shared-architecture.md`](./.agents/rules/shared-architecture.md): Monorepo structure and `@cake-planet/shared` boundaries across `web/`, `mobile/`, and `backend/`.
- [`shadcn-component-policy.md`](./.agents/rules/shadcn-component-policy.md): Mandatory de-styling and Cake Planet token restyling for UI primitives.
- [`simple-english-copy.md`](./.agents/rules/simple-english-copy.md): Plain, simple everyday English for all user-facing copy (no French/ornate/dev jargon).
- [`ui-scrollbar-policy.md`](./.agents/rules/ui-scrollbar-policy.md): Backgroundless, arrowless, hover-only scrollbars across all pages.
- [`performant-animations.md`](./.agents/rules/performant-animations.md): Server-safe, 3-tier hybrid animation policy (CSS for micro-interactions, lazy GSAP for below-the-fold reveals, zero LCP blocking).
- [`no-hardcoded-colors.md`](./.agents/rules/no-hardcoded-colors.md): Never hardcode hex/rgb/rgba colors in JSX/TSX; always use semantic Tailwind tokens from `web/src/app/globals.css`.

## Workspace Skills (`.agents/skills/`)
- [`shadcn-destyle-and-restyle`](./.agents/skills/shadcn-destyle-and-restyle/SKILL.md): SOP for stripping default shadcn styling and applying Cake Planet tokens.
- [`stitch-component-cloner`](./.agents/skills/stitch-component-cloner/SKILL.md): SOP for cloning Stitch HTML prototypes into React/Next.js components.
- [`gsap-server-safe-animations`](./.agents/skills/gsap-server-safe-animations/SKILL.md): SOP for adding performant, server-safe GSAP animations without converting Server Components to Client Components.

## Sub-Project Agent Guides
- **Web (`web/`):** [`web/AGENTS.md`](./web/AGENTS.md)
- **Mobile (`mobile/`):** [`mobile/AGENTS.md`](./mobile/AGENTS.md)
- **Backend (`backend/`):** [`backend/AGENTS.md`](./backend/AGENTS.md)
