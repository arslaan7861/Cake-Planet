# Cake Planet Frontend Agent Index & Standards

Guidelines, architectural rules, and development workflows for the Next.js App Router frontend:

## Rules (`web/.agents/rules/` & root `.agents/rules/`)
- [`frontend-features.md`](./.agents/rules/frontend-features.md): Strict vertical-slice feature rules (`api.<feature>.ts`, `hooks.<feature>.ts`, `schema.<feature>.ts`, `types.<feature>.ts`, `index.ts`), UI boundary separation in `src/components/`, and call-site toast handling.
- [`rendering-and-seo.md`](./.agents/rules/rendering-and-seo.md): Hybrid SSR initial render + TanStack Query interactive filtering, JSON-LD structured data, dynamic SEO metadata, and FastAPI proxying.
- [`shadcn-theming.md`](./.agents/rules/shadcn-theming.md): Mandatory rules for styling shadcn/ui components.
- [`simple-english-copy.md`](../.agents/rules/simple-english-copy.md): All user-facing copy must use plain, simple, everyday English (no French/ornate/dev jargon).
- [`ui-scrollbar-policy.md`](../.agents/rules/ui-scrollbar-policy.md): Backgroundless, arrowless, hover-only scrollbars across all pages (`src/app/globals.css`).
- [`performant-animations.md`](../.agents/rules/performant-animations.md): 3-tier hybrid animation budget — keep pages as Server Components, use CSS for micro-interactions, and lazy-load GSAP for below-the-fold reveals.
- [`no-hardcoded-colors.md`](../.agents/rules/no-hardcoded-colors.md): Never hardcode hex/rgb/rgba colors in JSX/TSX; always use semantic Tailwind tokens from `src/app/globals.css`.

## Skills (`web/.agents/skills/` & root `.agents/skills/`)
- [`add-frontend-feature`](./.agents/skills/add-frontend-feature/SKILL.md): Procedural runbook for scaffolding new frontend feature slices and UI components.
- [`gsap-server-safe-animations`](../.agents/skills/gsap-server-safe-animations/SKILL.md): SOP for adding performant, server-safe GSAP animations without converting Server Components to Client Components.
- [`shadcn-destyle-and-restyle`](../.agents/skills/shadcn-destyle-and-restyle/SKILL.md): SOP for stripping default shadcn styling and restyling to Cake Planet tokens.
- [`stitch-component-cloner`](../.agents/skills/stitch-component-cloner/SKILL.md): SOP for cloning Stitch HTML prototypes into Cake Planet React/Next.js components.

<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
