# 🌟 All-in-One Google Stitch Master Prompt for Cake Planet

Copy and paste the single mega-prompt below directly into **Google Stitch**. It instructs Stitch's AI design agent to first decide the theme and design tokens (`DESIGN.md`), and then generate the interconnected multi-screen mockups for all platforms in a unified canvas.

---

```text
Act as a Principal Product Designer and Creative Art Director. Create an end-to-end multi-platform UI mockup and complete design system for "Cake Planet" — a hybrid artisanal bakery and global cake gifting network that combines an in-house flagship bakery with a blind, white-label partner bakery network in other cities.

### PART 1: ESTABLISH THE DESIGN THEME & SYSTEM (theme.md / DESIGN.md)
First, define and lock a cohesive visual theme for the entire ecosystem:
- Brand Aesthetic: Artisanal luxury, warm confectionery charm, celebratory, and ultra-clean modern digital commerce.
- Color Palette: 
  - Primary Accent: Sophisticated confectionery berry rose (#C44569) for CTAs and highlights.
  - Backgrounds: Warm vanilla cream (#FFFDF9) for soft, appetizing breathing room.
  - Dark Contrast: Deep cocoa truffle brown (#24140E) for high-contrast readable typography instead of harsh black.
  - Dietary Badges: Clear emerald leaf green for "100% Eggless / Pure Veg" and warm amber brown for "Contains Egg".
  - Celebration Accent: Warm baked crust gold (#E5A93C) for premium/bespoke tags.
- Typography: Elegant celebratory editorial serif for display headlines paired with an ultra-clean geometric sans-serif for prices, weights, and controls.
- Geometry: Friendly 14px rounded card radiuses, subtle warm elevation shadows, and spacious padding.

---

### PART 2: GENERATE THE MULTI-PLATFORM SCREENS ACROSS THE CANVAS

Generate the following 5 interconnected core screens showcasing the entire customer-to-kitchen-to-partner journey:

1. [DESKTOP WEB] LOCATION SELECTION MODAL & DYNAMIC CITY HOMEPAGE:
   - High-converting modal over a blurred luxury bakery storefront with headline: "Where are we sending sweetness today?".
   - Pincode/city search input with quick-select chips (Mumbai, Delhi NCR, Bengaluru, Jaipur, Dubai, London) and note: "Catalog & prices update based on delivery city".
   - Underneath, the homepage displays a sticky top bar: "📍 Delivering to: Mumbai (Change)", a 100% Eggless quick toggle, and hero banner: "Handcrafted Celebrations Delivered Fresh Across Mumbai".
   - Category grid for Birthday Cakes, Designer Theme Cakes, Fresh Pastries, Artisanal Cookies, and Savory Bakes with dynamic city price tags (e.g., "₹749 in Mumbai").

2. [DESKTOP WEB] CAKE DETAIL & PERSONALIZATION SCREEN (PDP):
   - Belgian Chocolate Truffle Cake detail view with multi-angle slice photography.
   - Weight selector pills (0.5kg serves 4-5, 1kg serves 8-10, 2-tier).
   - "Message on Cake" interactive text field with live preview on a confectionery ribbon.
   - Add-on cross-sell drawer: Designer candles, sparkling toppers, and handwritten cards.
   - Delivery Slot Scheduler featuring Standard Delivery, Fixed Time, and Midnight Surprise Delivery (11:30 PM - 12:15 AM).

3. [ANDROID MOBILE APP] CUSTOM CAKE BUILDER & EXPRESS DAILY BAKES:
   - Native Android mobile layout (Material You / modern rounded cards).
   - Top section with daily fast bakes (Pastries, Croissants, Cookies) with "45 min delivery" badges.
   - Interactive 4-step Bespoke Cake Stepper: Shape & Size ➔ Flavor & Base ➔ Inscription ➔ Inspiration Photo Uploader.
   - Real-time estimated price pill with floating CTA: "Request Baker Confirmation".
   - Bottom navigation bar: Home, Categories, Custom Builder, and Orders.

4. [WEB SAAS DASHBOARD] SUPER ADMIN & BLIND PARTNER DISPATCH DESK:
   - Modern dark/light hybrid admin operations portal managing outstation city orders.
   - Split view KPI header: Total Orders, Revenue, In-House Kitchen vs. Partner City Dispatched.
   - Data Table for Outstation Orders (e.g., #CP-8492 to Bengaluru):
     - Displays Cake Specs (1 kg Red Velvet, 100% Eggless, Inscription: "Happy 25th Sarah").
     - Shows Assigned Local Partner Bakery (Dropdown of vetted local bakeries in Bengaluru).
     - Financial Margin Breakdown: Partner Base Cost (₹650) vs. Customer Retail Price (₹1,199) vs. Net Profit (₹549 / 45.7%).
     - Action Button: "Generate WhatsApp Partner Work Order" (Creates a white-label chit hiding customer retail price/margins).

5. [TABLET & MOBILE] IN-HOUSE KITCHEN KDS & DELIVERY RIDER APPS:
   - Split view showing:
     - (A) Tablet Kitchen Display (KDS): Active baking queue cards with countdown timers, highlighted 100% Eggless badges, and exact icing inscriptions.
     - (B) Android Delivery Rider App: Fragile cake pickup checklist, "Do not ring bell, surprise birthday gift" instructions, and "Slide to Start Delivery" button.

Connect all screens visually to maintain the cohesive Cake Planet brand identity.
```
