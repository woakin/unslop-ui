# Phase 1B: UX, Layout Stability & System Consistency (18 Rules)

Clean visuals fail if the underlying interaction structure, URL state, spacing, geometry, or cross-screen system is broken. Apply all 18 rules before running Step 3 (The Second Cut) and entering Phase 2.

---

## Interaction Architecture (Rules 23–29)

### 23. Never Nest Modals
- **Slop pattern:** Opening a modal on top of another modal (e.g., *New event* -> *Add guests* -> *Create group* -> *Discard this group?*), creating stacked backdrops and trapped focus.
- **Fix:** Keep modal depth to a maximum of **1**. Resolve sub-tasks inline inside the single modal using a combobox, inline autocomplete with removable chips, collapsible section, or step transition within the same container. If a flow genuinely needs multiple rich views, make it a dedicated page or drawer instead of stacked dialogs.

### 24. Make Full Rows Clickable and Highlight on Hover
- **Slop pattern:** Interactive list or table rows where clicking the row does nothing (forcing users to hunt for a tiny underlined `View` link) or where hovering over a clickable row with a `>` chevron gives zero visual feedback.
- **Fix:** Make the entire row the primary interactive target (`<a>`, `<button>`, or stretched-link pattern), show a subtle trailing chevron (`>`) to signal navigation, and apply an immediate hover and focus-within background highlight across the full row. Elevate secondary row actions above the stretched overlay without nesting `<button>` inside `<a>`.

```css
.interactive-row {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-radius: 8px;
  cursor: pointer;
  transition: background-color 120ms ease-out;
}
.interactive-row:hover,
.interactive-row:focus-within {
  background-color: rgba(0, 0, 0, 0.05);
}
.row-primary-link::after {
  content: "";
  position: absolute;
  inset: 0;
}
/* Elevate any secondary button/link inside the row above the stretched overlay */
.row-secondary-action {
  position: relative;
  z-index: 1;
}
```

### 25. One Primary Button
- **Slop pattern:** Styling multiple actions on the same screen or card as identical solid high-emphasis primary buttons (e.g., an invoice view where `Edit`, `Download`, `Duplicate`, and `Send invoice` are all solid black buttons competing equally for attention).
- **Fix:** Allow **at most one** primary button per view or focal section for the single most important action (`Send invoice`). Demote all supporting actions (`Edit`, `Download`, `Duplicate`) to secondary, subtle-fill, or ghost button variants so visual hierarchy guides the user immediately.

### 26. Put Controls Next to What They Change
- **Slop pattern:** Grouping unrelated action buttons into a disconnected `Quick actions` box at the top of an account or settings screen (`Change plan`, `Replace card`, `Edit address`, `Add member`), detached from the `Plan`, `Payment`, `Billing address`, and `Members` rows below.
- **Fix:** Delete the disconnected `Quick actions` box and place each button directly inline with the row it modifies (`Plan` -> `Change`, `Payment` -> `Replace`, `Billing address` -> `Edit`, `Members` -> `Add`). Proximity removes ambiguity and shortens button labels naturally.

### 27. No Toast for the Obvious
- **Slop pattern:** Firing green `Success! Setting updated successfully.` toast popups every time the user flips a toggle switch, checks a box, or performs an action whose result is already visible right where they clicked, piling banners on top of the UI.
- **Fix:** Let direct manipulation controls communicate their own immediate state change without a toast. Reserve toasts for non-obvious, background, or reversible outcomes (such as a failed save/rollback, an undoable deletion, or a completed background export).

### 28. Keep Filters in the URL
- **Slop pattern:** Storing list filters, sort order, search queries, or active tabs (`Dogs allowed`, `Up to 10 km`) solely in ephemeral component state, so refreshing the page or sharing the link (`example.com/hikes`) wipes the user's selection.
- **Fix:** Sync active filters, search terms, sort keys, and view tabs to URL search parameters (`example.com/hikes?dogs=yes&max=10km`) using router/History API state so reloads, bookmarks, browser back/forward, and shared links always restore the exact view.

### 29. Follow Expected Placement Conventions
- **Slop pattern:** Unnatural element placement that breaks established user expectations, such as showing `Total $64.00` at the top of a checkout screen above address and payment inputs while leaving `Place order` detached at the bottom.
- **Fix:** Put key elements where users expect to act on them:
  - **Checkout:** Place the order summary and `Total` directly above the `Place order` button so users verify the final amount at the point of commitment.
  - **Headers and bars:** Keep brand or back navigation on the left, primary actions on the right, and destructive actions clearly separated from safe defaults.
  - **Forms:** Group related fields logically, place labels consistently above inputs, and keep the primary submit button aligned with the form column.

---

## Layout Stability, Spacing & Geometry (Rules 30–38)

### 30. No Layout Shift
- **Slop pattern:** Images, embeds, banners, or async badges load after first paint and push titles, prices, inputs, and buttons downward (Cumulative Layout Shift / CLS), causing misclicks.
- **Fix:** Always reserve intrinsic dimensions before media loads:
  - Set explicit `width`/`height` attributes or CSS `aspect-ratio` (e.g., `aspect-ratio: 16 / 9`) on image containers.
  - Render a neutral placeholder box matching the exact final size while the asset loads.
  - Reserve fixed heights for async banners, error messages, or inline status indicators where layout stability matters.

### 31. Use One Skeleton
- **Slop pattern:** A loading view flashes through multiple inconsistent states before showing content (e.g., a 2x2 card grid skeleton -> a flash of *"No messages yet"* empty state -> a generic list of horizontal lines -> the actual avatar-and-message list).
- **Fix:** Render **one single loading skeleton** whose geometry closely mirrors the final loaded layout (e.g., circular avatar + two stacked text bars + right-aligned timestamp stub), then swap directly into the real content. Never flash an empty state while `isLoading` is still true.

### 32. Stop Fading Everything In
- **Slop pattern:** Wrapping every page section below the fold in scroll-triggered `opacity: 0 -> 1` reveal animations (`IntersectionObserver`, `whileInView`), so scrolling down flashes blank white voids while users wait for text and prices to fade in.
- **Fix:** Render scrolled content immediately visible at full opacity. Content should already be painted the instant the user scrolls to it. Reserve entrance transitions strictly for newly opened modals, drawers, or menus triggered by user action, never as a scroll-gating delay.

### 33. Fix Your Scrollbar
- **Slop pattern:** Expanding a list or opening a long container triggers a thick default OS scrollbar with up/down arrows that shoves the entire container content left by 15–17px, breaking alignment.
- **Fix:** Prevent horizontal shift and style scrollable containers cleanly:
  - Reserve gutter space with `scrollbar-gutter: stable;` where appropriate.
  - Apply subtle, thin scrollbars (`scrollbar-width: thin;` and clean WebKit thumb styling without arrow buttons) so scrolling integrates with the container instead of fighting it.

```css
.scroll-container {
  overflow-y: auto;
  scrollbar-gutter: stable;
  scrollbar-width: thin;
  scrollbar-color: rgba(0, 0, 0, 0.22) transparent;
}
/* Fallback for browsers without standard scrollbar-width (Chromium 121+ prioritizes standard properties) */
@supports not (scrollbar-width: thin) {
  .scroll-container::-webkit-scrollbar {
    width: 6px;
  }
  .scroll-container::-webkit-scrollbar-track {
    background: transparent;
  }
  .scroll-container::-webkit-scrollbar-thumb {
    background: rgba(0, 0, 0, 0.22);
    border-radius: 9999px;
  }
}
```

### 34. Keep Every Page the Same Width
- **Slop pattern:** Navigating across sibling pages or tabs (e.g., `Overview`, `Cards`, `Settings`) jumps between wildly different container widths, making headings, labels, and right-aligned values lurch horizontally on every tab switch.
- **Fix:** Wrap sibling views and tab panels in a single shared page shell with a locked `max-width` and consistent horizontal padding (`padding-inline`) so the left and right content edges remain anchored across every view.

### 35. Don't Squeeze Text
- **Slop pattern:** Pairing multi-word titles and descriptions on the left with wide controls on the right (such as a 3-option `Everyone | Friends | Only me` segmented control in a settings list), crushing the copy into cramped 3–4 line narrow columns.
- **Fix:** Give text comfortable horizontal measure (1–2 lines) by choosing an appropriately compact control (e.g., a compact select dropdown `Friends ⌄`) or stacking the wide control below the label when horizontal space is tight.

### 36. Align Everything Exactly
- **Slop pattern:** Forms, cards, and stacked sections where the heading, field labels, input borders, and submit button sit at slightly different horizontal offsets or inconsistent widths (drifting by 2px–12px across sibling elements).
- **Fix:** Snap every heading, label, input edge, divider, and action button onto a single shared alignment axis. Use full-width (`width: 100%`) inputs inside a unified form column and remove stray per-element left/right margins or mismatched padding so vertical guide lines run cleanly from top to bottom.

### 37. Group Related Things
- **Slop pattern:** Applying identical uniform vertical gaps (`32px` everywhere) between section titles, field labels, inputs, sibling fields, separate sections, and the submit button, making labels float equidistant from the inputs above and below them.
- **Fix:** Use deliberate spacing tiers based on the Law of Proximity:
  - **Tight gap** (`6px–8px`) between a label and its own input.
  - **Medium gap** (`20px–24px`) between sibling fields in the same group.
  - **Generous gap** (`40px–60px`) between separate sections (`Traveler` vs `Passport`) and before the primary action button.

### 38. Match Nested Corners (Concentric Radii)
- **Slop pattern:** Giving a parent card and its nested child (image, inset panel, button) the exact same `border-radius`, or mixing clashing radii inside one card (a sharp-cornered image, slightly rounded secondary button, and full-pill primary button), creating awkward, uneven corner gaps.
- **Fix:** Calculate concentric radii with `outer_radius = inner_radius + padding` (or `inner_radius = max(0, outer_radius - padding)`) and keep sibling controls on the same radius scale so inner edges hug the outer container evenly:

```css
.card {
  --card-padding: 12px;
  --inner-radius: 12px;
  padding: var(--card-padding);
  border-radius: calc(var(--inner-radius) + var(--card-padding));
}
.card-media,
.card-button {
  border-radius: var(--inner-radius);
}
```

---

## System Consistency (Rules 39–40)

### 39. Use Fewer Font Sizes
- **Slop pattern:** A single card or screen mixes 6–8 arbitrary font sizes (e.g., `66px`, `61px`, `47px`, `41px`, `34px`, `26px`, `22px`), destroying visual hierarchy and making the UI feel assembled by committee.
- **Fix:** Constrain each component or screen to a tight, intentional scale of **3 to 4 distinct font sizes** (e.g., Title, Body/Primary Value, Secondary/Metadata). Create additional distinction with weight (`400` vs `500`/`600`) and color contrast (primary ink vs muted ink) instead of inventing more sizes.

### 40. Reuse Components and Tokens Across Screens
- **Slop pattern:** Using different controls for the same interaction on one screen (toggle switch, checkbox, `Yes` dropdown, and `On / Off` segmented control for four notification settings), or shipping sibling screens (`Classes`, `Bookings`, `My Profile`) with mismatched card radii, centered vs left-aligned headers, inconsistent row heights, mixed `18:00` vs `6:00 PM` formats, and different button shapes and casing (`Book Class` pill vs `Add booking` rounded vs `Edit` square).
- **Fix:** Pick one canonical component per interaction pattern and share one set of spacing, radius, header-alignment, casing (sentence case), and button tokens across every screen so the whole product feels built by one hand.
