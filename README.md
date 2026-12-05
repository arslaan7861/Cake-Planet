# 🎂 Cake Planet — Global Distributed Bakery & Multi-City Gifting Ecosystem

> **Client Presentation & UI/UX Design Specification**  
> A hybrid e-commerce and multi-city bakery fulfillment network — combining an in-house flagship bakery with a white-label distributed partner network across domestic and international cities.

---

## 🌟 Concept & Business Model Overview

**Cake Planet** is an innovative bakery platform operating on a **Hybrid Direct & Distributed Fulfillment Model** (similar to modern global gifting networks like Interflora or Ferns N Petals, customized specifically for cakes, pastries, and confectionery items).

```
                                      ┌─────────────────────────────────┐
                                      │           CAKE PLANET           │
                                      │   Global Multi-City Platform    │
                                      └────────────────┬────────────────┘
                                                       │
                           Customer enters target Delivery City & Pincode
                                                       │
                                   ┌───────────────────┴───────────────────┐
                                   ▼                                       ▼
                       [ HOME CITY / FLAGSHIP ]                [ OTHER CITIES (NETWORK) ]
                     Own Kitchen & Fleet Delivery             Blind White-Label Partner Network
                                   │                                       │
                      ┌────────────┴────────────┐             ┌────────────┴────────────┐
                      ▼                         ▼             ▼                         ▼
               👩‍🍳 In-House Kitchen       🛵 In-House   🏢 Vetted Local Bakery      🛵 Partner Bakery's
                 (KDS Tablet App)         Riders App   (Bakes & Packages Cake)     Own Local Delivery
                                                       *Unaware of storefront / margins*
```

### 1. Home City Operations (Direct Fulfillment)
- **Production:** In-house flagship kitchen with master pastry chefs, handling daily bakes, high-end customized cakes, and party orders.
- **Logistics:** In-house delivery fleet managed via the **Cake Planet Delivery Partner App** with custom temperature-controlled packaging.

### 2. Outstation & Other Cities (Blind Drop-Shipping / White-Label Network)
- **Model:** When a customer orders for another city, Cake Planet's operations desk automatically routes the order to a vetted local partner bakery in that target city.
- **Blind Fulfillment:** The local bakery fulfills and delivers the cake through their own delivery team. They operate as a supplier/contractor without direct knowledge of the front-facing Cake Planet platform, markups, or customer pricing.
- **Branded Experience:** Partner bakeries are provided standardized instructions, greeting cards, and packaging guidelines to ensure consistent quality.

### 3. Dynamic Location & Pricing Architecture
- **Location-First Experience:** Customers select their delivery city/pincode upfront.
- **Dynamic Catalog:** Only items feasible for that specific city are displayed.
- **Dynamic Pricing & Delivery Surcharges:** Product retail prices, midnight delivery charges, and standard courier/hand-delivery fees dynamically recalculate based on the destination city's tier, local supplier costs, and distance.

---

## 🎯 Target Audience & Core Value Proposition

| Audience | Scenario & Need | Solution Provided |
| :--- | :--- | :--- |
| **Global & NRI Customers** | Living abroad or in another city, wanting to send fresh birthday/anniversary cakes to family in their hometown. | Multi-currency, location-targeted ordering with guaranteed local same-day or midnight delivery. |
| **Local Customers (Home City)** | Wanting premium, handcrafted cakes, pastries, and cookies from Cake Planet's signature kitchen. | Full bespoke customizer, express 45-min delivery, live kitchen baking tracker. |
| **Corporate Clients** | Multi-city employee gifting (e.g., 50 birthday cakes delivered simultaneously across 10 different cities). | Bulk destination scheduler, centralized invoicing, dynamic city-based rate calculation. |
| **Cake Planet Ops Team** | Coordinating orders across dozens of partner cities without leaking customer pricing to local bakeries. | "Partner Dispatch Desk" in Admin Portal with profit margin tracking, automated order routing chits, and delivery proof verification. |

---

## 🧁 Bakery-Specific UX Considerations & Unique Features

1. **Location Modal & Sticky City Switcher:**
   - Prominent prompt upon first visit: *"Where should we deliver your cake today?"*
   - Real-time catalog filtering and dynamic price recalculation when switching between cities.
2. **Dynamic Pricing Engine (Per City / Pincode):**
   - Base Price + City Tier Surcharge + Partner Delivery Fee + Midnight Slot Premium.
   - Transparent price breakdown at checkout: *"Delivery to Indiranagar, Bengaluru: ₹150 (Delivered fresh by our local artisan partner)"*.
3. **Celebration & Surprise Gifting Mode:**
   - Option to hide pricing slip/invoice from the physical box.
   - Digital greeting card with customized handwritten notes.
   - Recipient coordination mode: *"Don't spoil the surprise! Call recipient only when the driver is outside the gate."*
4. **Interactive Cake Builder (Tiered by City Availability):**
   - In Home City: Full 3D/step-by-step bespoke cake customizer with image uploads.
   - In Partner Cities: Standard curated celebration catalog with customizable text inscriptions, eggless/vegan toggles, and photo print tops.
5. **Add-On Cross-Sell Drawer:**
   - Designer candles, numbered candles, party poppers, fresh flower bouquets, gourmet chocolates, and teddy bears.

---

## 📱 Detailed System Component Breakdown

### 1. 🛍️ Customer Public Website & Mobile App (Android/Native)

- **Landing & Discovery:**
  - Hero banner adapting to the selected city (e.g., *"Delivering Happiness in Mumbai"* vs *"Fresh from our Oven in Jaipur"*).
  - City selector in top navigation bar with auto-detect geolocation.
  - Dietary toggles: **100% Eggless (Pure Veg)**, Gluten-Free, Sugar-Free.
- **Product Details Page (PDP):**
  - City-specific stock availability indicator (*"Order within 2 hrs for delivery today in New Delhi"*).
  - Inscription text box with live visual preview (*"Message on Cake"*).
  - Add-on drawer (candles, greeting card, flowers).
- **Checkout & Scheduler:**
  - Standard Delivery, Fixed Time Slot, Early Morning, or **Midnight Surprise (11:30 PM - 12:15 AM)**.
  - Transparent delivery fee breakdown based on the destination pincode.
  - Payment gateway supporting international cards, UPI, Google Pay, Apple Pay, and PayPal.

---

### 2. 📊 Super Admin & Global Dispatch Operations Portal (Web)

*The central command hub powering the distributed bakery network.*

- **Dynamic City & Pricing Master:**
  - Configure product prices per city/region.
  - Define delivery fees and free-delivery thresholds per pincode.
- **Partner Bakery Directory & City Network Manager:**
  - Database of partner bakeries per city: Contact person, phone, WhatsApp, payment terms, agreed base wholesale cost, and rating.
  - Categorization of partners by specialization (e.g., designer cakes vs. standard bakes).
- **Order Routing & Blind Dispatch Desk:**
  - When an order arrives:
    - **If Home City:** Automatically dispatched to the In-House Kitchen Tablet App.
    - **If Other City:** Flagged for partner dispatch. Generates a **White-Label Partner Work Order** (omits customer retail price, shows only recipient details, cake specs, inscription message, delivery slot, and agreed supplier settlement price).
    - One-click WhatsApp / Email dispatch chit generator for local bakeries.
- **Margin & Profit Analytics:**
  - Real-time gross margin calculation: `Customer Price - Partner Cost - Delivery Cost = Net Profit`.
- **Delivery Proof & QA Desk:**
  - Review photo proof uploaded by the local bakery/driver before releasing partner payouts.

---

### 3. 👩‍🍳 In-House Kitchen & Store App (Tablet / POS — Home City Only)

- Kitchen Display System (KDS) displaying real-time baking tickets for home city orders.
- Detailed visual spec cards for custom tier cakes, flavor mixtures, and inscriptions.
- Counter POS for walk-in retail customers purchasing fresh daily bakery items (pastries, breads, cookies).
- Integration with barcode printing for Cake Planet signature boxes and security seals.

---

### 4. 🛵 In-House Delivery Partner App (Android — Home City Only)

- Used exclusively by Cake Planet's own rider fleet in the home city.
- Cake safety checklist (box balance, temperature check, candle package attached).
- Route navigation with delivery notes (*"Handle with care — 2-tier Fondant Cake"*).
- Photo capture on delivery and OTP verification.

---

## 🎨 UI Mockup Strategy: Using Google Stitch

### Can we use Google Stitch?
**Yes, Google Stitch is an exceptional fit for this phase.**

Google Stitch (by Google Labs) is an AI-native design canvas designed specifically for rapidly translating product requirements into clickable, multi-screen UI flows and design systems:

1. **How Google Stitch fits our workflow:**
   - **`DESIGN.md` Synchronization:** Stitch allows us to define our design tokens (warm bakery colors, typography, layout rules) in a clean markdown file, ensuring all generated screens match the brand identity.
   - **Multi-Screen Prompting:** We can prompt Stitch to generate the complete user journey: *City Selection Modal ➔ Home Page with City Banner ➔ Product Page with Dynamic Price ➔ Inscription Customizer ➔ Cart & Add-Ons ➔ Checkout Slot Picker*.
   - **Interactive Prototyping:** Stitch generates clickable prototypes that the client can interact with on desktop or mobile before any line of backend code is written.
   - **Export Options:** Stitch designs can be exported directly to **Figma** (for polished client presentations) or clean **HTML/Tailwind/React** code when ready for implementation.

### Google Stitch Prompting Guidelines for Cake Planet Mockups

When using Google Stitch for the mockups, structure the workspace using these screen prompts:

- **Screen 1 (Location Selection Modal):**  
  *"A luxury artisanal bakery location modal over a blurred homepage. Clean input field with popular city chips (Mumbai, Delhi, Bengaluru, Dubai, London). Copy: 'Where are we sending sweetness today?'. Tone: Warm cream `#FFFDF9`, rich dark cocoa `#2C1810`, and berry rose `#C44569` accents."*
- **Screen 2 (Dynamic City Home & Catalog):**  
  *"Modern e-commerce homepage for Cake Planet. Top bar shows selected city 'Delivering to: Mumbai (Change)'. Hero carousel with gourmet celebration cakes. Grid displaying cakes with dynamic pricing ('₹699 in Mumbai') and an eggless/vegan filter badge. Sections for Daily Bakes (Pastries, Macarons, Cookies)."*
- **Screen 3 (Cake Detail & Personalization Screen):**  
  *"Cake detail page for a Belgian Chocolate Truffle Cake. Weight selector (0.5kg, 1kg, 2kg), 100% Eggless toggle switch, 'Message on Cake' live input field with preview on a confectionery ribbon, and delivery date/time slot preview."*
- **Screen 4 (Admin Partner Dispatch Desk):**  
  *"A clean SaaS dashboard for Cake Planet Operations. Split view showing incoming orders. Column 1: Home City (Direct kitchen prep). Column 2: Outstation Orders (Shows assigned partner bakery, base cost, retail price, gross margin, and a 'Dispatch WhatsApp Work Order' button)."*

---

## 🎨 Design System & Aesthetic Direction

### Color Palette
| Token | Name | Hex Code | Purpose |
| :--- | :--- | :--- | :--- |
| **Primary** | Confectionery Rose / Berry | `#C44569` | CTAs, key accents, promotion tags |
| **Background** | Warm Vanilla Cream | `#FFFDF9` | Soft, appetizing card & page backdrop |
| **Surface** | Pure White | `#FFFFFF` | Product cards, dialogs, inputs |
| **Text Primary** | Dark Truffle Cocoa | `#24140E` | High-contrast readable typography |
| **Accent Gold** | Artisan Crust Gold | `#E5A93C` | Premium/Bespoke tags, ratings, holiday badges |
| **Dietary Green** | Veg Emerald | `#2E7D32` | 100% Eggless certification badge |

### Typography
- **Display / Headers:** Playfair Display or Recoleta (Artisanal luxury & celebration feel).
- **Body & Inputs:** Plus Jakarta Sans or Inter (Crisp readability for weights, ingredients, and address inputs).

---

---

## 🎨 UI Mockup Suite & Interactive Showcase

All screens generated from Google Stitch are organized in the [`ui_designs/`](file:///home/arslaan/Desktop/Cake-planet/ui_designs/) directory.

### Quick Interactive Showcase:
Open [`ui_designs/index.html`](file:///home/arslaan/Desktop/Cake-planet/ui_designs/index.html) in your browser for a client presentation portal linking to every single screen!

```text
ui_designs/
├── index.html                                   # 🌟 Client Presentation Portal & Screen Showcase
├── DESIGN.md                                    # 🎨 Master Design Tokens (Artisanal Pâtisserie Theme)
│
├── 01_web_storefront/                           # 🛍️ Customer E-Commerce Storefront (7 Screens)
│   ├── 01_location_selection_gateway_modal/     # Entry city/pincode selection gateway
│   ├── 02_dynamic_city_homepage_mumbai/         # Dynamic city hero, categories, 9 AM fresh bakes
│   ├── 03_celebration_cakes_in_mumbai_plp/      # Filterable catalog (dietary, flavor, price)
│   ├── 04_belgian_truffle_cake_pdp_customizer/  # Slice view, live cursive icing ribbon, midnight slot
│   ├── 05_cart_celebration_add_on_drawer/       # Cart drawer with sparkler/greeting card upsells
│   ├── 06_celebration_gifting_checkout/         # Surprise gift toggle (hides invoice), multi-currency
│   └── 07_live_order_surprise_tracker/          # Post-purchase baking-to-doorstep live tracker
│
├── 02_web_admin_dashboard/                      # 📊 Super Admin & Operations Portal (8 Screens)
│   ├── 01_super_admin_operations_overview_kpi_hub/   # Multi-city revenue KPIs & pipeline status
│   ├── 02_the_blind_partner_dispatch_desk/          # WhatsApp work order generator (hides retail margin)
│   ├── 03_dynamic_city_pincode_pricing_matrix/       # City base price multipliers & delivery fees
│   ├── 04_partner_bakery_directory_onboarding_desk/  # Vetted supplier bakery directory & contracts
│   ├── 05_customer_360_directory_profile_view/      # CRM: LTV, taste profile DNA, order history
│   ├── 06_celebration_occasion_calendar_auto_reminders/ # CRM: Automated birthday/anniversary WhatsApp reminders
│   ├── 07_loyalty_rewards_customer_feedback_desk/   # CRM: Sweet Club coins & reviews resolution
│   └── 08_web_admin_interactive_prototype_hub/      # Linked operations prototype hub
│
└── 03_delivery_partner_app/                     # 🛵 In-House Delivery Partner App (2 Screens)
    ├── 01_rider_pickup_fragile_cake_inspection/ # Fragile safety checklist & surprise gift alert
    └── 02_turn_by_turn_navigation_handover/     # GPS route, discreet call, and photo proof on delivery
```

---

## 🗺️ Project Roadmap & Current Status

- [x] **Phase 1: Architecture & Business Model Specification**
- [x] **Phase 2: Google Stitch Design Tokens & Master Theme (`DESIGN.md`)**
  - Theme: *Artisanal Pâtisserie & Global Gifting*
  - Primary Berry Rose (`#971739`), Warm Vanilla Parchment (`#fdf9f1`), Dark Truffle (`#1c1c17`), Culinary Green (`#3c6848`).
- [x] **Phase 3: High-Fidelity UI Screens (HTML/CSS & Interactive Code)**
  - Web Storefront (7 Screens)
  - Web Admin Operations & CRM (8 Screens)
  - Delivery Partner App (2 Screens)
  - Master Showcase Gallery (`ui_designs/index.html`)
- [ ] **Phase 4: Client Presentation & Walkthrough**
  - Walk the client through `ui_designs/index.html` and the live clickable prototypes.
- [ ] **Phase 5: Technical Implementation (Post Sign-Off)**
  - Full-stack production engineering with Next.js, backend order routing engine, and mobile apps.

