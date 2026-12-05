# 🎨 Google Stitch Prompts & Theme Generation Guide for Cake Planet

This document contains step-by-step master prompts tailored for **Google Stitch** to generate the design theme (`DESIGN.md` / `theme.md`) and the complete multi-platform UI mockups for **Cake Planet**.

---

## 🌟 Step 1: Let Google Stitch Decide the Theme (`DESIGN.md`)

In Google Stitch, you can let the AI design agent generate the complete theme, color tokens, and styling rules. Paste this master prompt into Stitch's design system panel or canvas:

### 📋 Prompt: Theme & Visual Identity Generation

```text
Act as a world-class creative art director and UI design system architect. Create a comprehensive, modern visual theme and design system for "Cake Planet", a premium multi-city artisanal bakery and global cake gifting platform. 

Generate the design system tokens and document them as `DESIGN.md` (or `theme.md`) with the following creative direction:
- Brand Mood: Artisanal, celebratory, delectable, premium, and trustworthy. Evoke the sensory delight of a warm luxury bakery combined with the frictionless ease of modern digital gifting.
- Color Palette: Formulate a cohesive palette with:
  1. Primary Accent: A sophisticated confectionery berry or warm rose tint for buttons, badges, and CTAs.
  2. Backgrounds: Warm vanilla/creamy off-white surfaces that feel appetizing and spacious.
  3. Dark Text & High Contrast: Deep dark cocoa truffle brown (instead of harsh cold black) for typography and structural borders.
  4. Dietary Accents: Clear culinary leaf green for "100% Eggless / Pure Veg" and warm brown for "Contains Egg".
  5. Celebration Gold/Amber: For luxury bespoke badges, star reviews, and festival banners.
- Typography Pairings: 
  - Display/Headings: An elegant, celebratory serif or modern editorial typeface conveying craftsmanship.
  - Body & UI Controls: An ultra-clean, geometric sans-serif optimized for legibility across prices, sizes, and timestamps.
- Component Rules: 
  - Subtle card borders with gentle warm shadows (avoid harsh drop shadows).
  - Friendly rounded corner radius (12px to 16px for cards, pill shapes for filter tags).
  - Generous whitespace that lets high-definition food photography be the centerpiece.

Output the complete design tokens, font hierarchy, spacing scale, and component styling rules.
```

---

## 🖥️ Step 2: Prompts for All Platform UI Mockups

---

### Part 1: Public E-Commerce Website (Desktop Web)

#### Screen 1.1 — City Selection & Geolocation Onboarding Modal
```text
Design a high-converting, elegant location selector modal for Cake Planet on desktop web. 
- The background shows the softly blurred bakery homepage.
- The modal features:
  - Header: "Where should we deliver sweetness today?" with a delightful cake illustration icon.
  - Search input: "Search your city, area, or pincode..." with an "Auto-detect my location" button.
  - Quick-select pill chips for popular cities: Mumbai, Delhi NCR, Bengaluru, Jaipur, Dubai, London.
  - Friendly badge explaining: "Prices, fresh bakes, and delivery slots update based on your selected city."
  - Follows the Cake Planet warm cream and dark cocoa theme from DESIGN.md.
```

#### Screen 1.2 — Dynamic City Homepage & Discovery
```text
Design the desktop homepage for Cake Planet after the user selects "Mumbai".
- Top Navigation Bar:
  - Cake Planet brand logo.
  - Sticky location badge: "📍 Delivering to: Mumbai, Bandra West (Change)".
  - Dietary switch: Toggle for "100% Eggless / Pure Veg only".
  - Search bar, Currency/Country selector, Wishlist, and Cart with item counter badge.
- Hero Section:
  - Promotional carousel with headline: "Handcrafted Celebrations Delivered Fresh Across Mumbai".
  - CTAs: "Explore Celebration Cakes" and "Design a Custom Cake".
- Category Visual Row:
  - Birthday Cakes, Designer Theme Cakes, Fresh Pastries & Slices, Artisanal Cookies & Macarons, Savory Bakes, Gift Hampers.
- Dynamic Catalog Grid:
  - Product cards showing high-res cake photos, flavor name, dynamic price ("₹749 in Mumbai"), rating (4.9★), "Bakes in 60 mins" badge, and quick "Add to Cart / Customize" button.
```

#### Screen 1.3 — Product Detail Page (PDP) with Personalization
```text
Design the desktop Product Detail Page for "Belgian Dark Chocolate Truffle Cake".
- Left side: High-definition image carousel with multiple angles, including a slice cross-section revealing moist sponge texture.
- Right side:
  - Title, 4.9-star rating, dietary tag ("100% Eggless Available").
  - Dynamic pricing reflecting the selected delivery city ("₹899 for 1 kg in Mumbai").
  - Weight Selector: Pill buttons for 0.5 kg (serves 4-5), 1 kg (serves 8-10), 2 kg, and Multi-tier.
  - Personalization Box: "Message on Cake" text field with live preview ribbon ("e.g., Happy 25th Birthday Sarah!") and character counter (0/30).
  - Add-ons Drawer: Checkboxes for Designer Candles, Sparkling Toppers, and Handwritten Greeting Card (+₹49).
  - Delivery Slot Checker: Date picker calendar with early-morning, standard, and midnight delivery preview.
  - Primary CTA: "Add to Box & Choose Delivery Slot".
```

#### Screen 1.4 — Checkout & Gifting Delivery Scheduler
```text
Design the desktop checkout page focused on celebration gifting.
- Left column:
  - Delivery Details: Recipient Name, Phone, Full Address, and Landmark.
  - Delivery Type Selector:
    - Standard Delivery (Free)
    - Fixed Time Window (₹99)
    - Midnight Surprise Delivery (11:30 PM - 12:15 AM) (₹199)
  - "Is this a surprise gift?" toggle: Automatically hides price invoice from the delivery box and prompts for a personalized greeting card note.
- Right column:
  - Order Summary: Item details, custom message proof, selected add-ons.
  - Transparent Price Breakdown: Product Subtotal, Destination City Logistics Fee, Midnight Surcharge, Total Payable.
  - Secure Payment Options: UPI, Credit/Debit Cards, NetBanking, International Cards / Apple Pay.
```

---

### Part 2: Customer Android Mobile App

#### Screen 2.1 — Mobile Home & Express Delivery Feed
```text
Design a native Android mobile app home screen for Cake Planet (Material You / modern rounded design).
- Status bar & Top App Bar:
  - Compact location chip at top: "📍 Mumbai (Tap to switch)".
  - Dietary filter icon (Green leaf for 100% Eggless quick toggle).
  - Search bar with micro-copy: "Search chocolate truffle, cupcakes, cookies...".
- Story Circles:
  - Circular animated avatars for "Chef's Specials", "Midnight Bakes", "Under 60 Mins", "Eggless", "Party Hampers".
- "Bake in a Flash" Horizontal Card Carousel:
  - Fast-delivery daily bakery items (Pastries, croissants, tea cakes) with a "45 min delivery" badge.
- Bottom Navigation Bar:
  - 4 tabs: Home, Explore/Categories, Custom Cake Builder, and My Orders.
```

#### Screen 2.2 — Mobile Cake Customizer & Bespoke Builder
```text
Design the mobile app screen for "Custom Cake Builder".
- Visual Step-by-Step progress tracker: 1. Shape & Size ➔ 2. Flavor & Base ➔ 3. Message & Decoration ➔ 4. Inspiration Photo.
- Visual selectors with tactile rounded cards:
  - Shape: Round, Heart, Square, 2-Tier.
  - Flavor Base: Dutch Truffle, Vanilla Buttercream, Red Velvet, Lotus Biscoff, Fresh Fruit.
  - Inspiration Photo Uploader: "Upload photo or sketch of your dream design (Optional)".
  - Real-time estimated price pill at the bottom with a sticky CTA: "Review & Request Baker Confirmation".
```

#### Screen 2.3 — Mobile Live Order & Surprise Tracker
```text
Design the native Android mobile order tracking screen for a scheduled birthday cake delivery.
- Top section: Celebratory banner with delivery countdown timer ("Arriving tonight between 11:30 PM - 12:00 AM").
- Animated Step Progress Bar:
  - Step 1: Order Confirmed
  - Step 2: Freshly Baking in Kitchen
  - Step 3: Decorating & Message Inscribed
  - Step 4: Quality Checked & Safety Sealed
  - Step 5: Rider On the Way
- Delivery Details Card:
  - Destination City: "Delivering to Bandra, Mumbai".
  - Recipient: "Rahul Sharma (Surprise Delivery — No price receipt attached)".
  - Rider contact button & live map snippet showing vehicle moving with gentle cake handling indicator.
```

---

### Part 3: Super Admin & Global Dispatch Operations Portal (Web Dashboard)

#### Screen 3.1 — Global Operations & Multi-City Overview
```text
Design a high-density, modern SaaS web dashboard for Cake Planet Headquarters.
- Top bar: Profile avatar, multi-city filter dropdown ("All Cities" or specific city like "Jaipur - Partner Hub", "Delhi NCR", "Mumbai"), date range picker, and system notifications.
- Key Metrics KPI Cards:
  - Today's Total Orders (e.g., 248 Orders across 8 cities).
  - Total Revenue & Gross Margin % (e.g., ₹2,84,500 | 38.4% Margin).
  - In-House Kitchen Orders vs. Partner City Orders (e.g., 110 In-House / 138 Partner Dispatched).
  - Active Midnight Deliveries tonight (42 pending).
- Live Order Flow Map:
  - Map or visual table showing active fulfillment in different cities with color-coded status badges.
```

#### Screen 3.2 — Blind Partner Dispatch Desk (Outstation Cities)
```text
Design the "Partner Dispatch Desk" screen inside the Admin Portal.
This view is specifically engineered for managing outstation orders routed to local third-party bakeries without revealing customer retail margins.
- Data Table with columns:
  - Order ID & Destination City (e.g., #CP-8492 — Bengaluru).
  - Cake Specifications & Size (e.g., 1 kg Red Velvet, 100% Eggless, Inscription: "Happy Anniversary Mom & Dad").
  - Assigned Local Partner Bakery (Dropdown with vetted local bakeries in that city, e.g., "The French Loaf, Indiranagar - 4.8★").
  - Partner Base Cost vs. Customer Retail Price (e.g., Partner Cost: ₹650 | Retail Price: ₹1,199 | Net Margin: ₹549 / 45.7%).
  - Delivery Slot & Type (Midnight Delivery / 11:45 PM).
  - Quick Actions:
    - Button: "Generate WhatsApp Partner Work Order" (Creates a white-label text/PDF chit containing only cake specs, delivery address, recipient phone, and supplier payout—strictly hiding customer pricing).
    - Button: "Verify Photo & Mark Delivered".
```

#### Screen 3.3 — Dynamic City & Pincode Pricing Matrix
```text
Design the "City Pricing & Logistics Rules" management interface in the Admin Portal.
- Master Table allowing admins to set rules per city:
  - Columns: City Name, Tier (Tier 1 / Tier 2), Status (Active / Paused), Base Price Multiplier (e.g., 1.0x vs 1.25x), Default Delivery Fee, Midnight Surcharge, Free Delivery Threshold.
  - Quick modal/drawer: "Add New Partner City" with fields for City Name, Local Partner Contact, Pincodes Served, and Payout Terms.
```

---

### Part 4: In-House Bakery Kitchen & KDS App (Tablet / POS — Home City)

#### Screen 4.1 — Kitchen Display System (KDS) Tablet View
```text
Design a touch-friendly Kitchen Display System (KDS) interface for an iPad / Android Tablet placed in Cake Planet's flagship kitchen.
- Top Header: Current Kitchen Time, Filter by Station (Baking, Frosting/Assembly, Packing), and Sound Alert toggle.
- Kanban Card Grid with distinct color-coded urgency tickets:
  - Ticket Card:
    - Big order number & pickup time countdown (e.g., "DUE IN 35 MINS - 04:30 PM").
    - Cake Type: "1 kg Belgian Truffle - 100% EGGLESS (Highlighted in Green)".
    - Callout Box for Message: Inscription: 'Happy 1st Birthday Ayaan' in cursive white chocolate.
    - Large Action Buttons: "Move to Frosting", "Mark Ready to Pack", "Print Box Label".
```

---

### Part 5: In-House Delivery Partner App (Mobile Android — Home City Fleet)

#### Screen 5.1 — Rider Pickup & Fragile Cake Inspection
```text
Design the delivery rider mobile app screen for picking up a cake from the flagship store.
- Order Header: "Order #CP-5021 - 2-Tier Celebration Cake (Fragile: Keep Level)".
- Safety Checklist before start:
  - Checkbox: "Insulated delivery bag clean & secured".
  - Checkbox: "Complimentary candles and knife inside box pocket".
  - Button: "Capture Box Quality Photo" (To prove cake was flawless at handover).
- Customer Info: Recipient Name, Delivery Address, and Surprise instructions: "Do not ring bell, recipient is sleeping, please call".
- Large slider button at bottom: "Slide to Start Delivery Navigation".
```
