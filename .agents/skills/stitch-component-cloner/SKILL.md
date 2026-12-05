---
name: stitch-component-cloner
description: Standard operating procedure for referencing, analyzing, and faithfully cloning Stitch UI prototypes and mockups into Cake Planet React/Next.js components.
---

# Stitch Component Cloner & Reference Skill

This skill defines the exact workflow for referencing the Stitch screen prototypes located in `ui_designs/` and translating them into modular, type-safe, and responsive React/Next.js components that integrate seamlessly with Cake Planet's design system tokens and restyled UI primitives.

## 1. Discovery & Screen Mapping

All Stitch HTML/CSS prototypes and visual reference screenshots are organized in `ui_designs/`:
- `ui_designs/00_authentication/`: Customer & staff login/registration screens (web & mobile).
- `ui_designs/01_web_storefront/`:
  - `01_location_selection_gateway_modal/`
  - `02_dynamic_city_homepage_mumbai/`
  - `03_celebration_cakes_in_mumbai_plp/`
  - `04_belgian_truffle_cake_pdp_customizer/`
  - `05_cart_celebration_add_on_drawer/`
  - `06_celebration_gifting_checkout/`
  - `07_live_order_surprise_tracker/`
- `ui_designs/02_web_admin_dashboard/`: Operations, KPI hubs, dispatch desks, pricing matrix.
- `ui_designs/03_mobile_customer_experience/`: Mobile screens for vitrine, customizer, and order tracking.
- `ui_designs/04_mobile_rider_operations/`: Courier pickup, thermal probe, delivery proof.

## 2. Extraction & Conversion Rules

When referencing a screen in `ui_designs/<category>/<screen>/code.html`:

1. **Semantic Separation**:
   - Extract global chrome elements (Header/Navbar, Announcement Bar, Footer) into dedicated components in `web/src/components/storefront/navigation/` or `web/src/components/admin/navigation/`.
   - Extract domain components (PastryCard, HubSwitcherModal, InscriptionField, CartDrawer) into modular subcomponents.

2. **Tailwind v4 Token Mapping**:
   The Stitch HTML uses static utility classes (e.g. `bg-surface`, `text-primary`, `bg-primary-container`, `font-display-md`). Map them directly to Cake Planet's `@theme inline` tokens in `web/src/app/globals.css`:
   - `bg-surface` -> `bg-[#fdf9f1]` or `bg-surface`
   - `text-primary` -> `text-[#971739]` or `text-primary`
   - `bg-primary-container` -> `bg-[#b8324f]`
   - `font-display-*` -> `font-serif` (`Playfair Display`)
   - `font-body-*` / `font-label-*` -> `font-sans` (`Plus Jakarta Sans`)

3. **Icon Migration**:
   - Stitch HTML uses Google Material Symbols (`<span class="material-symbols-outlined">...</span>`).
   - Convert these to lightweight, type-safe **`lucide-react`** icons:
     - `pin_drop` -> `MapPin`
     - `search` -> `Search`
     - `favorite` -> `Heart`
     - `shopping_bag` -> `ShoppingBag`
     - `expand_more` -> `ChevronDown`
     - `storefront` -> `Store`
     - `flight` -> `Plane`
     - `thermostat` -> `Thermometer`
     - `eco` -> `Leaf`
     - `verified` -> `CheckCircle2`

4. **Primitive Integration**:
   - Replace raw `<button>` and `<input>` elements with restyled Cake Planet primitives (`Button`, `Input`, `Badge`, `Card`, `Dialog`, `Sheet`) from `@/components/ui/`.
   - Preserve 50px pill button dimensions, 100% eggless indicators, and ambient cocoa shadows.

5. **Responsive Mechanics**:
   - Support responsive breakpoints: Mobile (<768px), Tablet (768px–1023px), and Desktop (1024px+).
   - Ensure horizontal scrolling sub-navbars hide webkit scrollbars and support touch swipe.
   - Collapse desktop search & menus into mobile-optimized drawers or bottom sheets.
