# Phase 2A: Ergonomics, Safety & Optical Precision (9 Details)

Apply these details **only after Phase 1 (Unslop) is complete**, and **only to components that actually exist** in the interface. Never invent new UI widgets just to showcase a craft detail.

---

## Optical Precision & Numeric Stability (Details 1–2)

### 1. Concentric Corners
- **Problem:** Using the same `border-radius` on a parent card and its nested child (image, inset box, button) makes the corner gap noticeably thicker than the straight edge gap, which makes the card look subtly off.
- **Fix:** Calculate concentric radii using the exact formula:
  ```text
  outer_radius = inner_radius + padding
  ```
  (Or equivalently, `inner_radius = max(0, outer_radius - padding)`.)
- **Example:** If an inner media container has `border-radius: 12px` and the card has `padding: 12px`, set the outer card's `border-radius: 24px`.
  ```css
  .card {
    --card-padding: 12px;
    --inner-radius: 12px;
    padding: var(--card-padding);
    border-radius: calc(var(--inner-radius) + var(--card-padding));
  }
  .card-media {
    border-radius: var(--inner-radius);
  }
  ```

### 2. Tabular Numbers
- **Problem:** Proportional digits have different widths (`1` is narrower than `8`), causing live prices, timers, counters, and aligned numeric table columns to jitter horizontally whenever values update.
- **Fix:** Add one line of CSS to all dynamic numbers, financial figures, timers, and numeric columns:
  ```css
  .numeric {
    font-variant-numeric: tabular-nums;
  }
  ```
  (In Tailwind: `tabular-nums`.)

---

## Interaction Ergonomics & Safety (Details 3–9)

### 3. Safe Triangle (Submenus)
- **Problem:** Moving the pointer diagonally from a parent menu item (e.g., `Share >`) toward an item in its open submenu crosses a sibling menu item (`Rename`, `Duplicate`), accidentally closing the submenu.
- **Fix:** Maintain a directional "safe triangle" (aim polygon) from the pointer's current position to the top and bottom corners of the open submenu. While the cursor stays inside that triangle and moves toward the submenu, ignore hover events on sibling items.
- **Implementation tip:** Prefer proven primitives that ship with safe-triangle pointer intent built in (Radix UI DropdownMenu/ContextMenu, Base UI Menu, Floating UI `safePolygon()`), or implement point-in-triangle hit-testing on `pointermove` with a short fallback timeout.

### 4. Hold to Delete
- **Problem:** A single accidental click on a destructive button immediately wipes important user work (or forces yet another repetitive confirmation modal).
- **Fix:** For high-impact destructive actions inline, require a **press-and-hold** interaction with an internal progress fill bar:
  - **2.0 seconds** to fill completely and trigger the deletion.
  - **0.2 seconds** to drain back to empty if the user releases early (nothing is deleted).
  - Cancel and drain immediately on `pointerup`, `pointerleave`, `pointercancel`, and `blur` so dragging away never triggers accidental deletion.
  - Always support keyboard users (`Space`/`Enter` hold or an accessible confirmation fallback) and expose clear `aria-label` instructions.

### 5. Instant Tooltips (Tooltip Groups)
- **Problem:** When scanning across a toolbar (`Bold`, `Italic`, `Underline`, `Strike`, `Color`), every single icon forces the user to wait through the full initial hover delay again.
- **Fix:** Wait once, then show the rest instantly:
  - First tooltip opens after the standard hover delay (e.g., `400ms–600ms`).
  - Once a tooltip is open, keep a warm-up window (e.g., `300ms` skip-delay) so hovering adjacent controls in the same group shows their tooltips immediately (`0ms` delay).
- **Implementation tip:** Wrap toolbars in a shared provider (e.g., Radix `TooltipProvider` with `delayDuration={400}` and `skipDelayDuration={300}`), or track a shared group `lastClosedAt` timestamp.

### 6. Optimistic Updates ("Optimistic Like")
- **Problem:** Tapping a low-risk action like Like, Bookmark, Star, or Toggle shows a spinner (*"Saving..."*) and forces the user to wait for a network round-trip before seeing feedback.
- **Fix:** Show it first, sync after:
  1. Immediately toggle the UI state and increment/decrement the counter on click.
  2. Send the request asynchronously in the background.
  3. Only if the request fails, cleanly roll back the state and notify the user with a concise error message.
- **When to skip:** Do not use optimistic success for irreversible financial transactions (payments, transfers) or critical server-validated mutations.

### 7. Toast Stack
- **Problem:** Triggering 2–4 notifications in quick succession stacks tall banners across a large portion of the viewport, burying underlying content.
- **Fix:** Collapse multiple toasts into a compact, layered depth stack (front toast fully visible, older toasts peeking behind with slight downward/upward offset and scale reduction). Expand the stack smoothly into a readable list on hover or focus so users can inspect or dismiss any item.

### 8. Avatar Fan-Out
- **Problem:** Tightly overlapping avatar circles hide who is actually in a project or workspace, forcing users to guess from one visible initial.
- **Fix:** On hover or focus over the avatar stack, smoothly fan the avatars apart (increasing gap/`translateX`) and reveal each member's name label underneath. Keep the default resting state compact, and allow tap-to-toggle on touch devices so mobile users can also inspect the list.

### 9. Swipe Actions (Dense Lists)
- **Problem:** Placing permanent `Archive` and `Delete` buttons on every single row of an inbox or list adds heavy visual clutter and invites accidental taps.
- **Fix:** Keep resting list rows clean and scannable while preserving full-row click for primary navigation:
  - On touch/mobile interfaces, reveal `Archive` / `Delete` behind a horizontal swipe gesture.
  - On desktop pointer interfaces, pair swipe support with clean hover/focus-revealed row actions (or a compact overflow menu elevated above the row's primary link) so mouse and keyboard users always have discoverable access.
