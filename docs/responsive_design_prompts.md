# 📐 Google Stitch Responsive Design System & Layout Prompt

This prompt instructs **Google Stitch** to generate fully responsive layout variations across all viewports (Large Desktop, Laptops, Tablets, and Mobile) for both the **Public E-Commerce Website** and the **Admin Operations Dashboard**.

---

## 📋 The All-in-One Responsive Layout Master Prompt

```text
Act as a Principal UI/UX Architect and Design System Specialist. Extend the "Cake Planet" design system (DESIGN.md) to define strict responsive layout behaviors, grid breakpoints, and viewport adaptations for all screens across the ecosystem.

### PART 1: RESPONSIVE BREAKPOINT & FLUID GRID ARCHITECTURE
Establish and document the standard fluid grid rules:
- Mobile Viewport (375px - 430px): 4-column grid, 16px margins, 12px gutters. Touch targets minimum 48x48px.
- Tablet Viewport (768px - 1024px / iPad portrait & landscape): 8-column grid, 24px margins, 16px gutters.
- Medium Desktop / Laptop (1024px - 1440px): 12-column grid, 32px margins, 20px gutters, max-width container 1280px.
- Large / Ultra-Wide Desktop (1440px - 1920px+): 12-column grid, centered 1440px content canvas, generous breathing space.

---

### PART 2: RESPONSIVE ADAPTATION RULES BY PLATFORM

1. PUBLIC E-COMMERCE WEBSITE (Show Desktop 1440px vs. Tablet 834px vs. Mobile 390px):
   - Navigation:
     - Desktop: Full horizontal header with sticky "📍 Delivering to: [City]" selector, inline search bar, 100% Eggless toggle switch, wishlist, and cart.
     - Tablet: Search condenses to an expandable icon; city badge remains prominent; cart drawer trigger.
     - Mobile: Sticky compact top bar with city chip and search icon; bottom navigation bar (Home, Categories, Customizer, Cart).
   - Product Grid & Categories:
     - Desktop: 4-column product grid with hover elevation. Horizontal category pill bar.
     - Tablet: 2-column or 3-column product cards. Horizontally swipeable category chip row.
     - Mobile: 2-column compact cards with quick-add overlay and horizontal story avatar circles.
   - Product Detail Page (PDP):
     - Desktop/Laptop: Two-column split layout. Left side: 50% width sticky image gallery with thumbnail carousel. Right side: Scrollable customization panel (weight, live "Message on Cake" preview ribbon, add-on drawer, midnight delivery slot picker).
     - Mobile/Tablet: Single-column vertical flow. Top: Full-width swipeable image carousel. Bottom: Customization controls with a sticky bottom action bar containing price and "Choose Delivery Slot" CTA.

2. ADMIN OPERATIONS PORTAL & DISPATCH DESK (Show Large Desktop 1920px vs. Laptop 1280px vs. Tablet 1024px vs. Mobile 390px):
   - Large Desktop / Laptop:
     - Fixed collapsible left sidebar navigation (Dashboard, Multi-City Matrix, Dispatch Desk, Inventory).
     - 4-card KPI row (Revenue, Total Orders, In-House Kitchen vs. Partner City Dispatched, Midnight Deliveries).
     - Dense 8-column Data Table for outstation orders with inline WhatsApp dispatch buttons and margin analytics.
   - Tablet (Landscape & Portrait):
     - Sidebar collapses into an icon-only rail or hamburger overlay.
     - KPI cards reflow into a 2x2 grid.
     - Data table enables sticky horizontal scrolling with frozen "Order ID" and "Actions" columns.
   - Mobile Web View (390px):
     - Top app bar with slide-out drawer menu and city filter dropdown.
     - KPI metrics display as a horizontal swipeable carousel.
     - Data table transforms into stacked "Order Cards" displaying: Customer City Badge, Cake Flavor, Margin Pill, and a full-width "Dispatch Work Order" button.

3. FLAGSHIP KITCHEN DISPLAY SYSTEM (KDS Tablet Viewports):
   - Tablet Landscape (1024px): 3-column Kanban board (To Bake ➔ Frosting/Assembly ➔ Ready for Dispatch).
   - Tablet Portrait (768px): 2-column scrollable Kanban board with large high-contrast touch buttons for kitchen chefs wearing gloves.

Generate connected responsive artboards displaying side-by-side viewport comparisons (Desktop, Tablet, Mobile) for both the E-Commerce Storefront and the Operations Dashboard, adhering strictly to the warm luxury Cake Planet theme.
```
