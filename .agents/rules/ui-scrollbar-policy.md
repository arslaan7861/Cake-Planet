# UI Scrollbar Policy (All Pages)

Across every page and scrollable container in `web/` (navigation bars, tables, modals, drawers, lists):

1. **No Background or Track:** Scrollbar tracks and corners must always have `background: transparent` — never render a grey or solid scrollbar track.
2. **No Scrollbar Arrows:** Always hide `::-webkit-scrollbar-button` (`display: none`).
3. **Hover-Only Visibility:** Scrollbar thumbs must be `transparent` by default and only appear when the scrollable container is actively hovered (`:hover`), using a thin, pill-rounded (`border-radius: 9999px`) warm cocoa tint (`rgba(69, 52, 41, 0.25)`).
4. **Global Enforcement:** Defined globally in [`web/src/app/globals.css`](../../web/src/app/globals.css). Do not override with browser-default scrollbars or opaque tracks in component styles.
