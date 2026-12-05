# 👑 Cake Planet — Complete Multi-Viewport Web & Native Master Prompt for Google Stitch

This updated master prompt explicitly instructs **Google Stitch** to:
1. **Let Stitch decide the brand theme, colors, and typography** (`DESIGN.md`).
2. **Generate full responsive Web UI screens across 4 distinct viewports**:
   - 🖥️ **Desktop Web (1440px+)**
   - 💻 **Laptop / Medium Web (1024px - 1280px)**
   - 📱 **Tablet Web (768px - 834px)**
   - 📲 **Mobile Web (375px - 430px)**
3. **Generate the dedicated Native Mobile / Tablet Apps separately**:
   - 📱 **Customer Android Native App**
   - 👩‍🍳 **Flagship Kitchen KDS Tablet App**
   - 🛵 **Delivery Rider Android App**
4. Strictly enforce anti-"AI slop" art direction, sensory micro-interactions, and high-readability UX hierarchy.

---

```text
Act as an Executive Creative Director and Principal Multi-Platform UI/UX Architect. Design the complete digital ecosystem for "Cake Planet" — an artisanal cake boutique and global multi-city bakery gifting distributor. 

You (Google Stitch) will invent and establish the brand theme, color tokens, and typography hierarchy, and document them in `DESIGN.md`.

---

### PART 1: LET STITCH DECIDE THE THEME & DESIGN TOKENS (DESIGN.md)
Invent a signature, cohesive visual identity tailored for an ultra-premium, modern confectionery and celebratory gifting brand:
- Mood & Essence: Artisanal craft, warm culinary elegance, mouth-watering visual appetite appeal, and effortless modern digital gifting. Completely avoid generic "AI slop" (no pitch-black crypto dashboards, no glowing purple/blue gradients, no cold tech Bento grids).
- Color Palette Generation: Choose a bespoke palette consisting of:
  1. A primary celebration signature tone for CTAs, active highlights, and emotional focus.
  2. Warm, appetizing, edible background and surface tones (e.g., whipped cream, warm vanilla parchment, soft dairy tints) that provide expansive breathing room.
  3. High-contrast typography colors inspired by rich dark confectionery (e.g., deep dark cocoa or espresso) rather than harsh synthetic black.
  4. Contextual status badges: Clear culinary green for "100% Eggless / Pure Vegetarian", warm amber for "Contains Egg", and celebration gold for luxury bespoke tiers and reviews.
- Typography Scale & Pairings:
  - Display/Headlines: Select an editorial, celebratory serif or modern artisanal typeface with personality, elegance, and warm human craftsmanship.
  - Body, Prices & Controls: Select an ultra-clean, highly legible geometric/humanist sans-serif with loose letter spacing for labels and clear tabular numbers for prices and timestamps.
- Component Geometry: Generous rounded corners (14px to 18px), soft organic ambient elevations that mimic physical bakery display trays, and immaculate white space.

---

### PART 2: PRODUCT & BUSINESS MODEL DEFINITION
Cake Planet operates on a unique Hybrid Direct & Distributed Fulfillment Model:
1. Flagship Home City: Cake Planet bakes and delivers directly with its own master pastry kitchen (Kitchen Display Tablet App) and own delivery fleet (Rider Android App). Offers full bespoke 3D custom cakes and fresh daily bakery goods (croissants, cookies, cupcakes, savory puffs).
2. Outstation & Global Partner Network: Customers can send cakes to other domestic and international cities. Orders are routed to vetted local bakeries who fulfill and deliver white-label ("blind fulfillment" — local bakeries handle baking and delivery without seeing customer retail pricing or platform margins).
3. Dynamic Location & Pricing Engine: Customer enters delivery city/pincode upfront. The catalog, item availability, retail pricing, and delivery surcharges recalculate dynamically based on the destination city.

---

### PART 3: RESPONSIVE WEB UI SCREENS (GENERATE FOR DESKTOP, LAPTOP, TABLET, AND MOBILE WEB)

Generate side-by-side responsive artboards for the Web UI across all four viewports:

#### [VIEWPORT A: DESKTOP WEB — 1440px+]
1. Storefront & Dynamic City Catalog:
   - Location Gateway: Modal asking "Where should we deliver sweetness today?" with pincode search, auto-detect, and popular city chips (Mumbai, Delhi NCR, Bengaluru, Jaipur, Dubai, London).
   - Sticky Header: "📍 Delivering to: [Selected City] (Change)", persistent "100% Eggless (Pure Veg)" toggle, search bar, currency selector, and cart pill.
   - Editorial Hero Banner: Asymmetrical layout with headline: "Handcrafted Celebrations Delivered Fresh Across [City]", featuring macro photography of cake textures and seasonal specials.
   - 4-Column Dynamic Product Grid: Cards showing dynamic city prices (e.g., "₹749 in Mumbai"), dietary badges, "Bakes in 60 mins" tag, star ratings, and an instant "Customize & Add" button.
2. Product Detail Page (PDP) & Customizer:
   - Two-column split layout: Left sticky photo gallery with cross-section slice view. Right side customization panel: portion comparison pills (0.5kg serves 4-5, 1kg serves 8-10, 2-tier), live "Message on Cake" field with interactive piping ribbon preview, add-on cross-sell drawer (sparkler candles, toppers, card), and date picker with Midnight Surprise slot (11:30 PM - 12:15 AM).
3. Super Admin Operations & Blind Partner Dispatch Portal:
   - Full-width collapsible sidebar + 4 KPI summary cards (Total Orders, Revenue, Kitchen vs. Partner City Dispatches, Midnight Deliveries).
   - Dense 8-column Data Table for outstation orders: Order ID, City, Cake Flavor/Inscription, Assigned Local Partner Bakery dropdown, Financial Split (Partner Cost vs. Retail Price vs. Net Gross Margin %), and "Generate WhatsApp Partner Work Order" button (produces white-label chit hiding retail margins).

#### [VIEWPORT B: LAPTOP / MEDIUM WEB — 1024px to 1280px]
- Storefront: 12-column grid container capped at 1200px. Header condenses with search bar adapting to a clean expandable input. Product catalog transitions to a 3-column grid with generous spacing.
- PDP: Balanced two-column split with proportional image scaling and sticky order summary.
- Admin Portal: Sidebar offers an icon-only collapsed rail mode; data table enables frozen sticky columns for Order ID and Actions with horizontal scrolling.

#### [VIEWPORT C: TABLET WEB — 768px to 834px PORTRAIT & LANDSCAPE]
- Storefront: Search condenses to an active search icon in the top bar. Horizontally swipeable category chip carousel. Product catalog reflows into an ergonomic 2-column card grid.
- PDP: Vertical flow: Top full-width image slider with thumbnail indicator dots; bottom panel contains cake customizers with a sticky bottom bar showing price and "Choose Delivery Slot" CTA.
- Admin Portal: KPI cards display as a 2x2 grid. Data table transforms into touch-friendly cards with horizontal swipe actions for "Dispatch" and "View Details".

#### [VIEWPORT D: MOBILE WEB — 375px to 430px SMARTPHONE BROWSERS]
- Storefront: Compact mobile web top bar with city location pill, eggless toggle leaf, and cart icon. Horizontal story circles for "Bake in a Flash / 45-min delivery". 2-column compact product cards with quick-add overlay.
- PDP: Single-column scroll. Full-width swipeable image gallery with pinch-to-zoom. Sticky bottom action bar fixed above browser navigation with dynamic price pill and "Add to Box" button.
- Checkout & Scheduler: Clean single-column accordion flow for recipient address, surprise gifting toggle (hides invoice), delivery slot picker, and one-tap payment (Apple Pay / Google Pay / UPI).
- Admin Portal Mobile Web: Top drawer menu, swipeable KPI metrics carousel, and stacked "Bakery Dispatch Docket Cards" with direct "Share WhatsApp Work Order" buttons.

---

### PART 4: SEPARATE DEDICATED NATIVE APPS (MOBILE & TABLET APPS)

Generate the following separate native app interfaces:

1. [CUSTOMER ANDROID NATIVE APP — 390px MOBILE]
   - Material You / modern rounded native ergonomics.
   - Persistent Bottom Navigation Bar (Home, Explore Categories, 4-Step Bespoke Cake Builder, My Orders).
   - Interactive 4-Step Custom Cake Builder: Shape & Weight ➔ Flavor & Base ➔ Inscription Ribbon ➔ Inspiration Photo Upload.
   - Native Live Order & Surprise Tracker: Animated step progress bar ("Oven Baking ➔ Decorating ➔ Safety Boxed ➔ Rider En Route") with driver call button and surprise delivery instructions.

2. [FLAGSHIP KITCHEN DISPLAY SYSTEM (KDS) — 1024px TABLET APP (HOME CITY)]
   - Touch-optimized for iPad / Android tablet mounted in the kitchen.
   - 3-Column Kanban Board: "Baking Queue", "Frosting & Decorating", "Boxed & Ready for Handover".
   - Color-coded tickets with urgent countdown timers ("DUE IN 25 MINS"), highlighted green 100% Eggless badges, and prominent customer message callout boxes for pastry chefs.

3. [IN-HOUSE DELIVERY RIDER ANDROID APP — 390px MOBILE (HOME CITY)]
   - Rider dispatch view: Fragile cake handling checklist (box upright, temperature insulated bag verified), customer surprise delivery notes ("Do not honk, call on arrival"), live turn-by-turn route, and mandatory "Capture Photo Proof on Delivery" button.

---

### PART 5: SENSORY CONFECTIONERY MICRO-INTERACTIONS & MOTION DESIGN
Incorporate visual indicators and states for these delightful micro-interactions:
1. Live Icing Piping Effect: Typing the cake message simulates cursive frosting being piped across a confectionery ribbon in real time.
2. Weight Comparison Scale-Morph: Tapping between 0.5kg and 1kg smoothly morphs the cake graphic scale, visually illustrating guest portion differences.
3. Celebratory Confetti Burst: Clicking "Add to Box" triggers an elegant micro-particle sparkler burst around the CTA, and the cart icon bobs with spring physics.
4. Midnight Delivery Starlight Shift: Selecting the Midnight Delivery slot smoothly shifts the card background into an elegant deep celestial shade with a glowing crescent moon icon.
5. Eggless Leaf Snap: Toggling "100% Eggless" triggers an organic leaf morphing animation with high-visibility emerald badges lighting up across all qualifying cakes.
6. Partner Dispatch Seal: Clicking "Dispatch WhatsApp Work Order" in the Admin portal turns into a physical wax-seal checkmark animation confirming handover.

Render the entire connected multi-platform ecosystem on the canvas, showing the responsive Web UI viewports (Desktop, Laptop, Tablet, Mobile Web) alongside the distinct Native App screens.
```
