# ✈️ Air Frontend

A modern, high-performance flight search and aggregation web application built with **Next.js 16 (App Router)**, **React 19**, **TypeScript 5**, **Tailwind CSS v4**, **TanStack Query v5**, **Zustand**, and **shadcn/ui**.

---

## 🌟 Key Architecture & Features

- **Next.js 16 App Router & React 19**: Server & Client component architecture optimized for fast initial render, streaming hydration, and minimal bundle sizes.
- **Flight Data Normalization & Type Safety**: End-to-end TypeScript contracts (`src/types/flight.ts`) consuming decoupled normalized payloads (`itineraries`, `legs`, `segments`, `places`, `carriers`, `agents`).
- **Skyscanner-Inspired UI/UX**: Inspired by Skyscanner's **Backpack Design System**:
  - 🔍 **Interactive Search Hero**: Origin/Destination swap, multi-city/round-trip toggles, passenger & cabin class popovers.
  - 📊 **3-Pill Sorting Ribbon**: Instant comparison across **Cheapest**, **Best (Recommended)**, and **Fastest** options.
  - 🎛️ **Real-Time Facet Filtering**: Dynamic stop filters, departure/arrival time sliders, airline multi-select, and eco-friendly ("Greener Choices") toggles.
  - 🛫 **Rich Flight Cards**: Airline branding, duration timelines with stop node tooltips, baggage tags, expandable segment drawers, and booking provider selection modals.
- **State Management & Caching**: **TanStack React Query v5** for session polling lifecycle management and **Zustand 5** for interactive client filter states.
- **Design System & Components**: Styled with **Tailwind CSS v4** and 40+ accessible **shadcn/ui** and **Base UI** primitives.
- **Visualization & Charts**: Integrated with **Recharts** for fare trend graphs and low-price calendar matrices.

---

## 🌐 SSR, Public Data & SEO Architecture (The Hybrid Pattern)

To achieve **100% on-page SEO**, **instant Largest Contentful Paint (LCP)**, and **Google Rich Search Snippets**, the application uses a **Hybrid SSR + ISR + Client Hydration** architecture.

```mermaid
sequenceDiagram
    autonumber
    actor User as Search Engine / User
    participant NextServer as Next.js 16 Server (SSR / ISR)
    participant Client as Browser (React 19 Hydration)
    participant Backend as FastAPI Backend (air-backend)
    participant Redis as Redis Cache (TTL)

    User->>NextServer: GET /flights?from=LON&to=NYC
    NextServer->>Backend: fetchPublicFlightsV1({ from: 'LON', to: 'NYC' })
    Backend->>Redis: In-Memory / Cached Fare Lookup
    Backend-->>NextServer: CanonicalFlightBatch JSON
    NextServer-->>User: Complete Server HTML (Pre-rendered Flight Cards + JSON-LD)

    Note over Client,Backend: Client Hydrates with initialData
    Client->>Client: User adjusts filter (e.g. "Direct only")
    Client->>Backend: TanStack Query fetch via /v1/flights/search/poll
    Backend-->>Client: Updated Filtered Results (No full page reload)
```

### 1. Public Route Grouping & Rendering Strategy

| Route Scope | Directory | Rendering Pattern | Data Source | Primary Objective |
| :--- | :--- | :--- | :--- | :--- |
| **Public Flight Pages** | `src/app/(public)/flights/` | **SSR + ISR (`revalidate = 60`)** | FastAPI Backend (`GET /api/v1/flights/...`) | 100% On-Page SEO, Instant TTFB/LCP, Pre-rendered HTML |
| **City & Route Landing Pages** | `src/app/(public)/routes/` | **ISR / Static Generation** | FastAPI Backend | Indexable landing pages for popular routes |
| **Interactive Live Search** | `src/app/(public)/search/` | **Hybrid Hydration** | SSR `initialData` + Client TanStack Query | Real-time live supplier polling |
| **User Dashboard & Alerts** | `src/app/(dashboard)/` | **Client Components (`"use client"`)** | Authenticated Bearer token API | Dynamic state, real-time price alerts, saved trips |

### 2. Implementation Rules for Public SSR Data

1. **Pre-Rendered HTML**:
   Server Components in `src/app/(public)/` fetch flight data on the Next.js server so that flight cards, airport codes, route details, and starting prices are fully visible in the raw HTML source code.
2. **Dynamic SEO Metadata**:
   Every public route exports `generateMetadata({ searchParams })` providing dynamic page titles, localized meta descriptions, OpenGraph social cards, and canonical URLs.
3. **Structured Data (JSON-LD)**:
   Public pages embed structured `<script type="application/ld+json">` schemas (e.g., `Flight`, `FlightReservation`, `ItemList`) for Google Rich Search Snippets.
4. **Seamless Client Hydration**:
   Pre-fetched server data is passed into Client Components as `initialData`. When the user toggles filters or adjusts dates, **TanStack Query** takes over seamlessly without flashing loading spinners or re-fetching initial server content:
   ```tsx
   // Example inside client search component
   const { data: flightBatch } = useQuery({
     queryKey: ["flights", "search", searchCriteria],
     queryFn: () => fetchFlightSearchV1(searchCriteria),
     initialData: isInitialSearch ? initialServerData : undefined,
   });
   ```
5. **Backend Proxy Rule**:
   Next.js Server Components and client hooks **must never call 3rd-party flight APIs directly**. All requests proxy through `air-backend` via `NEXT_PUBLIC_API_URL` to ensure single secret storage, normalized domain models, and shared Redis caching.

---

## 📐 Frontend Feature Architecture & Development Rules

All development in this repository strictly adheres to vertical-slice architecture and separation of concerns.

### 1. Vertical-Slice Feature Structure (`src/features/<feature>/`)

Every domain feature slice must reside in `src/features/<feature-name>/` with a strict set of core files:

```text
src/features/<feature-name>/
├── api.<feature>.ts      # Pure Axios network calls (returns Promise<ApiSuccess<T>>)
├── hooks.<feature>.ts    # TanStack Query hooks (useQuery, useMutation, cache invalidation)
├── schema.<feature>.ts   # Zod validation schemas & inferred types (z.infer)
├── types.<feature>.ts    # Feature-specific TypeScript models & response shapes
├── utils.<feature>.ts    # Pure transformation & helper functions (optional)
└── index.ts              # Public API barrier (re-exports only)
```

### 2. Layer Responsibilities & Boundaries

| Layer | Allowed Responsibilities | Strictly Forbidden |
| :--- | :--- | :--- |
| **`api.*.ts`** | Calls via `import { api } from "@/lib/api"`, explicit `/v1/...` version paths, returning `Promise<ApiSuccess<T>>` | React hooks, React Query, UI markup, `toast()`, router navigation |
| **`hooks.*.ts`** | `@tanstack/react-query` (`useQuery`, `useMutation`), server cache invalidation (`queryClient.invalidateQueries`) | `toast()`, `useRouter`, navigation, UI markup, raw `axios` calls |
| **`types.*.ts`** | Feature-scoped model interfaces, request/response payload types | Global/shared types (must live in `src/types/`) |
| **`schema.*.ts`** | Zod schemas (`z.object({...})`), inferred types (`z.infer`) | API calls, React hooks, side effects |
| **`utils.*.ts`** | Pure functions (date formatting, currency math, calculations) | React state, React hooks, API calls |
| **`index.ts`** | Public re-exports (`export * from ...`) | Inline logic, component definitions, new functions |

### 3. UI Boundary & Side-Effect Rules

- **No React Components in `src/features/`**:
  Feature-specific UI components (cards, forms, dialogs, drawers) MUST live in `src/components/<feature-name>/` (e.g., `src/components/flights/FlightCard.tsx`).
- **Call-Site Side-Effects**:
  Toast notifications (`toast.success`, `toast.error`), router navigation (`router.push`), modal closing, and form error binding (`form.setError`) are **always decided at the call site** inside the component, never inside mutation hooks.
- **Cross-Feature Isolation**:
  Features may only import from another feature's `index.ts` public barrier, never internal sub-files.

---

## 📁 Project Directory Structure

```text
air-frontend/
├── .agents/                               # AI agent rules & scaffolding runbooks
│   ├── rules/
│   │   ├── frontend-features.md           # Vertical-slice architecture & boundary rules
│   │   └── rendering-and-seo.md           # SSR, ISR & SEO decision framework
│   └── skills/
│       └── add-frontend-feature/SKILL.md  # Runbook for scaffolding new feature slices
│
├── docs/                                  # Architectural & UI/UX specifications
│   └── FLIGHT_UI_UX_SPECIFICATION.md      # Design tokens, wireframes & component guide
│
├── public/                                # Static assets, SVG icons, and airline logos
│
├── src/
│   ├── app/                               # Next.js App Router
│   │   ├── (public)/                      # Public SSR & ISR routes (Landing, Routes, Flight Search)
│   │   │   └── flights/
│   │   ├── (dashboard)/                   # Protected client-side routes (Alerts, Saved Trips)
│   │   ├── globals.css                    # Tailwind CSS v4 & theme variables
│   │   ├── layout.tsx                     # Root layout, fonts (Geist), & global providers
│   │   └── page.tsx                       # Home page / Flight search interface
│   │
│   ├── components/                        # Reusable design system components
│   │   ├── ui/                            # 40+ atomic shadcn/ui & Radix/Base primitives
│   │   │   ├── button.tsx
│   │   │   ├── card.tsx
│   │   │   ├── dialog.tsx
│   │   │   ├── popover.tsx
│   │   │   ├── calendar.tsx
│   │   │   ├── combobox.tsx
│   │   │   └── ...
│   │   │
│   │   └── flights/                       # Domain-specific flight search components
│   │       ├── search-hero/               # Search form, date picker, passenger stepper
│   │       ├── results/                   # Flight cards, leg rows, segment drawers
│   │       ├── filters/                   # Facet filters, price slider, stops toggle
│   │       └── sort/                      # Cheapest / Best / Fastest ribbon
│   │
│   ├── features/                          # Feature slices (api, hooks, schema, types)
│   │   └── flights/                       # Flights feature slice
│   │       ├── api.flights.ts
│   │       ├── hooks.flights.ts
│   │       ├── schema.flights.ts
│   │       ├── types.flights.ts
│   │       └── index.ts
│   │
│   ├── hooks/                             # Global reusable React hooks
│   │
│   ├── lib/                               # Axios client instance, API wrappers & cn helper
│   │   └── utils.ts
│   │
│   ├── providers/                         # Context & state providers (React Query, Theme)
│   │
│   └── types/                             # Strongly typed canonical domain interfaces
│       └── flight.ts                      # Normalized flight data contracts
│
├── .gitignore
├── AGENTS.md                              # AI coding assistant index & guidelines
├── CLAUDE.md                              # Assistant developer guide
├── components.json                        # shadcn/ui component configuration
├── eslint.config.mjs                      # ESLint configuration
├── next.config.ts                         # Next.js configuration
├── package.json                           # Node dependencies and project scripts
├── postcss.config.mjs                     # PostCSS plugins
├── tsconfig.json                          # TypeScript strict configuration
└── README.md                              # Project documentation
```

---

## 🚀 Getting Started

### Prerequisites
- **Node.js 20+** (or Node.js 22 LTS)
- **npm**, **pnpm**, or **yarn**

---

### 1. Clone the Repository
```bash
git clone https://github.com/your-org/air-frontend.git
cd air-frontend
```

### 2. Install Dependencies
```bash
npm install
# or
pnpm install
```

### 3. Setup Environment Variables
Create a `.env.local` file in the root directory:
```bash
NEXT_PUBLIC_API_URL=http://localhost:8000
```

---

### 4. Start the Development Server
```bash
npm run dev
# or
pnpm dev
```

Open **`http://localhost:3000`** in your browser to view the application.

---

## 🛠️ Available Scripts

| Script | Command | Description |
| :--- | :--- | :--- |
| **`dev`** | `npm run dev` | Starts the Next.js development server with Turbopack / Fast Refresh |
| **`build`** | `npm run build` | Compiles the production build |
| **`start`** | `npm run start` | Runs the compiled production server |
| **`lint`** | `npm run lint` | Runs ESLint checks across the codebase |

---

## 🎨 UI/UX Design System Tokens

The application follows the **Skyscanner / Backpack Design System** guidelines:

| Token | Hex Value | Usage |
| :--- | :--- | :--- |
| **Primary Brand (Sky Blue)** | `#0062E3` | Primary action buttons, active search tabs, flight route lines |
| **Midnight Navy** | `#05203C` | Hero header background, typography headings, primary contrast |
| **Eco Green (Greener Choice)** | `#00A698` | Eco-friendly flight badges (`-15% CO₂ emissions`) |
| **Canvas Background** | `#F1F2F4` | Main page neutral background |
| **Surface Card** | `#FFFFFF` | Flight itinerary cards with `border-black/5` and soft elevation |

---

## 🔗 Related Documentation & Repositories

- **Backend Repository**: [`air-backend`](../air-backend/README.md)
- **Frontend Feature Rules**: [`.agents/rules/frontend-features.md`](.agents/rules/frontend-features.md)
- **Rendering & SEO Rules**: [`.agents/rules/rendering-and-seo.md`](.agents/rules/rendering-and-seo.md)
- **Flight Data Ingestion Specification**: [`DATA_INGESTION_INTERFACES_SPEC.md`](../air-backend/docs/DATA_INGESTION_INTERFACES_SPEC.md)
- **Frontend UI/UX Specification**: [`FLIGHT_UI_UX_SPECIFICATION.md`](docs/FLIGHT_UI_UX_SPECIFICATION.md)
- **TypeScript Contracts**: [`src/types/flight.ts`](src/types/flight.ts)

---

## 📄 License
This project is licensed under the Apache-2.0 License.
