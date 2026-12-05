# 🎨 Air Scanner — Frontend UI/UX Specification & Design System
**Reference: Skyscanner (Backpack Design System) & Modern Flight Aggregators**

---

## 1. Visual Identity & Design Tokens

Skyscanner's visual style emphasizes clarity, trust, high contrast, and zero cognitive load during high-intent booking journeys.

### 1.1 Color Palette
- **Primary Brand (Sky Blue)**: `#0062E3` (Interactive accents, CTAs, flight paths)
- **Deep Navy (Hero Background / Headings)**: `#05203C` (Premium, stable feel for header & hero)
- **Eco Green (Greener Choice)**: `#00A698` / `#0E766E` (Highlights flights with lower CO₂ emissions)
- **Surface / Background**:
  - Main Canvas: `#F1F2F4` (Light neutral gray)
  - Card Surface: `#FFFFFF` with subtle border `rgba(0,0,0,0.08)` and crisp shadow `0 2px 4px rgba(0,0,0,0.04)`
- **Price Highlighting**:
  - Lowest price green / dark bold: `#05203C` with large font size (`text-xl font-bold`)
  - Warning/Deals tag: `#FF6B00` (Urgency / limited seats left)

### 1.2 Typography & Spacing
- **Font Stack**: Geist Sans / Inter / System UI
- **Hierarchy**:
  - Search Hero Title: `text-3xl md:text-5xl font-extrabold tracking-tight`
  - Airport Code / Time: `text-lg md:text-xl font-bold tracking-normal`
  - Flight Duration / Stops: `text-xs text-muted-foreground font-medium`
  - Price Tag: `text-2xl font-black text-primary`

---

## 2. Core Screen & Component Breakdown

### 2.1 The Flight Search Hero (`<FlightSearchForm />`)
- **Trip Type Selector**: Segmented Control: `Round trip` | `One way` | `Multi-city`.
- **Inputs Grid**:
  1. **Origin Selector**: Auto-detects user location, autocomplete dropdown with nearby airports + entire city code (e.g. `LON` for all London airports).
  2. **Swap Button**: Circular icon button between Origin & Destination to invert routes with smooth rotation animation.
  3. **Destination Selector**: Autocomplete with popular destinations or "Explore everywhere" option.
  4. **Date Range Picker**: Two-stage popover calendar showing:
     - Specific dates
     - "Flexible dates" (Whole Month view showing day-by-day lowest prices)
  5. **Cabin & Passenger Popover**: Stepper controls (`+` / `-`) for Adults (18+), Children (0-17), Infants (<2), plus radio list for Economy, Premium Economy, Business, First.
  6. **"Direct flights only" & "Add nearby airports" Checkboxes**: Accessible directly below inputs.

```text
+---------------------------------------------------------------------------------------------------+
|  [● Round trip]  [○ One way]  [○ Multi-city]            [ 1 Adult, Economy ▾ ]                    |
+---------------------------------------------------------------------------------------------------+
|  [ 🛫 From: London (Any)   ]  <⇄>  [ 🛬 To: Tokyo (TYO)      ]  [ 📅 Oct 12 - Oct 26 ]  [ 🔍 Search ] |
+---------------------------------------------------------------------------------------------------+
|  [ ] Direct flights only    [ ] Add nearby airports                                               |
+---------------------------------------------------------------------------------------------------+
```

---

### 2.2 Search Results Header & Sorting Ribbon (`<SortTabs />`)
Skyscanner's hallmark 3-pill comparison matrix at the top of results:

| Tab | Badge / Label | Subtext | Focus / Behavior |
| :--- | :--- | :--- | :--- |
| **Cheapest** | 🏷️ Lowest Price | e.g. `$412 • 16h 20m` | Sorts strictly by ascending price |
| **Best (Recommended)** | 🌟 Recommended | e.g. `$465 • 12h 45m` | Weighted algorithm: minimal stops, short layovers, reputable carrier |
| **Fastest** | ⚡ Shortest Duration | e.g. `$620 • 11h 10m` | Minimum total elapsed travel time |

---

### 2.3 Filter Sidebar (`<FilterSidebar />`)
Dynamic facet counts updated in real-time as results stream in:
1. **Stops**:
   - `Direct` (e.g., from $520 - 4 options)
   - `1 Stop` (e.g., from $412 - 28 options)
   - `2+ Stops` (e.g., from $389 - 14 options)
2. **Departure / Arrival Times**: Dual-handle range sliders for Outbound and Return legs (Morning: 00:00-12:00, Afternoon: 12:00-18:00, Evening: 18:00-24:00).
3. **Airlines**: Checkbox list with airline logos, alliance filters (Star Alliance, SkyTeam, oneworld).
4. **Greener Choices**: Toggle for flights emitting -10% or lower CO₂.
5. **Duration Slider**: Max flight duration (e.g. up to 24h).

---

### 2.4 Flight Itinerary Card (`<FlightCard />`)

```text
+---------------------------------------------------------------------------------------------------+
| [Airline Logo] British Airways                                              🌱 18% less CO₂       |
|                                                                                                   |
|  10:25 LHR ──── 11h 30m (Direct) ──── 07:55 HND (+1)                                              |
|                                                                                                   |
|  12:40 HND ──── 14h 10m (1 stop • 1h 45m HKG) ──── 19:50 LHR                                      |
|                                                                                                   |
| ───────────────────────────────────────────────────────────────────────────────────────────────── |
|  🧳 1 Cabin bag included  •  6 booking options                from $680                           |
|  [ Details ▾ ]                                                [ Select Deal ➔ ]                   |
+---------------------------------------------------------------------------------------------------+
```

#### Key Micro-Interactions:
- **Duration Line**: Clean horizontal timeline with dots for stops. Hovering over a stop dot displays layover airport and duration tooltip (`Layover: 1h 45m in HKG`).
- **Expandable Segment Details Drawer**: Clicking "Details" opens a clean step-by-step breakdown:
  - Terminal information (Terminal 5 -> Terminal 2)
  - Aircraft model (Boeing 787-9 Dreamliner)
  - Layover warning (e.g. "Long layover: 6h 30m" or "Self-transfer warning")
- **Booking Provider Selection Modal**: Clicking "Select Deal" shows top OTAs and direct airline booking options ranked by price and customer trust rating.

---

## 3. Responsive & Mobile UX Strategy
- **Mobile Bottom Navigation / Sticky Search Bar**: Mobile screens condense search parameters into a sticky top pill (`LON → TYO • Oct 12-26 • 1 Pax`) with an edit button.
- **Filter Sheet**: Bottom sheet / slide-over drawer on mobile with a sticky "Apply Filters (XX results)" button.
- **Skeleton Loaders**: Shimmer pulse placeholders mirroring the flight card layout while the background polling session completes.

---

## 4. Frontend Component Directory Structure

Recommended structure for `air-frontend/src/`:
```text
src/
├── components/
│   ├── flights/
│   │   ├── search-hero/
│   │   │   ├── FlightSearchForm.tsx
│   │   │   ├── AirportCombobox.tsx
│   │   │   ├── PassengerPopover.tsx
│   │   │   └── DateRangePicker.tsx
│   │   ├── results/
│   │   │   ├── FlightCard.tsx
│   │   │   ├── FlightLegRow.tsx
│   │   │   ├── FlightSegmentDetails.tsx
│   │   │   ├── SortRibbon.tsx
│   │   │   ├── FilterSidebar.tsx
│   │   │   └── BookingProviderModal.tsx
│   │   └── calendar/
│   │       ├── PriceCalendarMatrix.tsx
│   │       └── FareGraph.tsx
├── hooks/
│   ├── useFlightSearchSession.ts   # React Query create-and-poll manager
│   └── useFlightFilters.ts         # Client-side filtering & sorting state
└── types/
    └── flight.ts                   # Strongly typed normalized contracts
```
