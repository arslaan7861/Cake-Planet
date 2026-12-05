# Zero Hardcoded Colors Policy

Never hardcode hex (`#...`), `rgb(...)`, or `rgba(...)` color values in `web/` JSX/TSX components or pages.

1. **Always Use `globals.css` Theme Tokens:**
   All colors must reference the semantic `@theme inline` tokens defined in [`web/src/app/globals.css`](../../web/src/app/globals.css):
   - **Surfaces:** `bg-surface`, `bg-surface-container-low`, `bg-surface-container`, `bg-surface-container-high`, `bg-surface-container-lowest`
   - **Brand & Actions:** `bg-primary` / `text-primary`, `bg-primary-container`, `bg-secondary` / `text-secondary`, `text-tertiary`, `bg-tertiary-fixed` / `text-tertiary-fixed`
   - **Typography:** `text-cocoa-solid`, `text-on-surface`, `text-on-surface-variant`, `text-cocoa-dust`, `text-on-primary`
   - **Dietary & Logistics:** `text-dietary-eggless`, `bg-dietary-eggless-bg`, `text-dietary-egg`, `bg-dietary-egg-bg`, `text-dietary-gold`, `bg-dietary-gold-bg`, `border-dietary-gold-border`, `text-logistics-transit`, `bg-logistics-transit-bg`
   - **Borders & Shadows:** `border-parchment-border`, `border-parchment-border-focus`, `shadow-cocoa-card`, `shadow-cocoa-hover`, `shadow-cocoa-modal`

2. **Add Missing Tokens to `globals.css` First:**
   If a design needs a new color or shadow, define it in `web/src/app/globals.css` under `@theme inline` first, then use its Tailwind utility class.

3. **Pre-Completion Check:**
   Scan modified `.tsx` files for `#[0-9a-fA-F]` or `rgba(` before finishing.
