# Simple English Copywriting & Sanitization Policy

All user-facing text in `web/` and `mobile/` (headings, buttons, labels, descriptions, empty states, emails, and metadata) must use **clear, simple, everyday English**.

## 1. Banned Jargon & Ornate Phrasing
Do **not** use:
- **French / culinary pretension:** `atelier`, `vitrine`, `pâtisserie` / `patisserie`, `gateau` / `gateaux`, `viennoiserie`, `cloches`, `joconde`, `feuilletine`, `chantilly`, `relais`, `grand cru` (unless part of an explicit product name where plain flavor notes still explain it).
- **Overly poetic / vague marketing:** `edible poetry`, `sensory pastry art`, `terms of gastronomy`, `knife ceremony`, `deliver sweetness`, `confection gazette`.
- **Internal / technical / SaaS jargon in customer UI:** `authenticate session`, `continuous thermal telemetry`, `cold-chain audit`, `dynamic live kitchen engine`, `dual delivery architecture`, `hubs operational`, `fulfillment concierge`.
- **Dev/placeholder copy on customer pages:** Never leave `Inspect All UI Components`, `shadcn primitive`, or `Component Design Verification` in storefront hero/landing sections.

## 2. Preferred Simple English Replacements
| Avoid | Use Instead |
| :--- | :--- |
| Atelier / Studio | Kitchen / Bakery / Store |
| Vitrine / Public Vitrine | Cake Menu / Store |
| Gateau / Creation | Cake |
| Bespoke | Custom |
| Inscription | Cake Message |
| Authenticate Session | Sign In |
| Fulfillment Concierge | Delivery Location |
| Cold-Chain Active / Insulated Shipping | Chilled Delivery |
| Order Slip / Production Queue | Order / Kitchen Order Queue |
| Portions | Serves X people |

## 3. Pre-Commit Sanitization Check
Before finishing any UI or copy change, scan the modified files for any remaining ornate, French, or technical jargon and rewrite it so a first-time shopper immediately understands what to do.
