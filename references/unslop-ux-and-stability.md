# Phase 1B: UX, Layout Stability & System Consistency (17 Rules)

Clean visuals fail if the underlying interaction structure, loading sequence, alignment, or cross-screen system is broken. Apply all 17 rules before entering Phase 2.

---

## Interaction Architecture (Rules 24–29)

### 24. Never Nest Modals
- **Slop pattern:** Opening a modal on top of another modal (e.g., *New event* -> *Add guests* -> *Create group* -> *Discard this group?*), creating stacked backdrops and trapped focus.
- **Fix:** Keep modal depth to a maximum of **1**. Resolve sub-tasks inline inside the single modal using a combobox, inline autocomplete with removable chips, collapsible section, or step transition within the same container. If a flow genuinely needs multiple rich views, make it a dedicated page or drawer instead of stacked dialogs.

### 25. Make the Full Row Clickable
- **Slop pattern:** List items or cards where clicking the row does nothing and the user has to hunt for a tiny underlined `View` link on the far right.
- **Fix:** Make the entire row the primary interactive target (`<a>`, `<button>`, or stretched-link pattern) with a clear hover/focus state across the whole row and a subtle trailing chevron (`>`) to signal navigation. Keep secondary actions accessible without breaking click semantics (avoid nesting `<button>` inside `<a>`).

```css
/* Clean full-row click pattern without invalid nested interactive elements */
.row {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: space-between;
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

### 26. Highlight Rows on Hover
- **Slop pattern:** Interactive list or table rows (such as an appointments list with `>` chevrons) that give zero visual feedback when the pointer hovers over them, leaving users unsure whether a row is clickable or which row is targeted.
- **Fix:** Apply a subtle, immediate hover and focus-visible background highlight across the full interactive row (for example, a light neutral surface tint with clean horizontal padding and subtle rounded corners, plus `cursor: pointer`).

```css
.interactive-row {
  border-radius: 8px;
  cursor: pointer;
  transition: background-color 120ms ease-out;
}
.interactive-row:hover,
.interactive-row:focus-within {
  background-color: rgba(0, 0, 0, 0.05);
}
```

### 27. One Primary Button
- **Slop pattern:** Styling multiple actions on the same screen or card as identical solid high-emphasis primary buttons (e.g., an invoice view where `Edit`, `Download`, `Duplicate`, and `Send invoice` are all solid black buttons competing equally for attention).
- **Fix:** Allow **at most one** primary button per view or focal section for the single most important action (`Send invoice`). Demote all supporting actions (`Edit`, `Download`, `Duplicate`) to secondary, subtle-fill, or ghost button variants so visual hierarchy guides the user immediately.

### 28. No Toast for the Obvious
- **Slop pattern:** Firing green `Success! Setting updated successfully.` toast popups every time the user flips a toggle switch, checks a box, or performs an action whose result is already visible right where they clicked, piling banners on top of the UI.
- **Fix:** Let direct manipulation controls communicate their own immediate state change without a toast. Reserve toasts for non-obvious, background, or reversible outcomes (such as a failed save/rollback, an undoable deletion, or a completed background export).

### 29. Study Real Apps
- **Slop pattern:** Invented, unnatural element placement that ignores established user expectations (for example, showing `Total $64.00` at the top of a checkout screen above address and payment inputs, leaving the `Place order` button detached at the bottom).
- **Fix:** Anchor layout and information placement to proven real-world app conventions:
  - **Checkout:** Place order summary / `Total` directly above the `Place order` button so users verify the final amount at the point of commitment.
  - **Navigation:** Keep brand/back left, primary actions right, destructive actions separated from safe defaults.
  - **Forms:** Group related fields naturally and align labels consistently above inputs.
  - When unsure about a screen's layout, compare it mentally against 2–3 respected production apps in the same category rather than inventing a novel arrangement.

---

## Layout Stability & Alignment (Rules 30–36)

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
- **Fix:** Render scrolled content immediately visible at full opacity. Content should already be painted the instant the user scrolls to it. Reserve subtle entrance transitions strictly for newly mounted interactive elements or initial above-the-fold modals, never as a scroll-gating delay.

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

### 35. Align Everything Exactly
- **Slop pattern:** Forms, cards, and stacked sections where the heading, field labels, input borders, and submit button sit at slightly different horizontal offsets or inconsistent widths (drifting by 2px–12px across sibling elements).
- **Fix:** Snap every heading, label, input edge, divider, and action button onto a single shared alignment axis. Use full-width (`width: 100%`) inputs inside a unified form column and remove stray per-element left/right margins or mismatched padding so vertical guide lines run cleanly from top to bottom.

### 36. Match Nested Corners
- **Slop pattern:** Mixing clashing corner radii inside the same card or container (for example, a sharp-cornered image, a slightly rounded secondary button, and a full-pill primary button all sitting inside one heavily rounded card), leaving awkward, uneven gaps at the outer corners.
- **Fix:** Harmonize every nested corner radius with its outer container using `inner_radius = max(0, outer_radius - padding)` (see Phase 2A *Concentric Corners* for the CSS custom-property pattern) and keep sibling buttons on the same radius scale so inner elements hug the card evenly.

---

## System & Editing Discipline (Rules 37–40)

### 37. Use Fewer Font Sizes
- **Slop pattern:** A single card or screen mixes 6–8 arbitrary font sizes (e.g., `66px`, `61px`, `47px`, `41px`, `34px`, `26px`, `22px`), destroying visual hierarchy and making the UI feel assembled by committee.
- **Fix:** Constrain each component or screen to a tight, intentional scale of **3 to 4 distinct font sizes** (e.g., Title, Body/Primary Value, Secondary/Metadata). Create additional distinction with weight (`400` vs `500`/`600`) and color contrast (primary ink vs muted ink) instead of inventing more sizes.

### 38. Reuse Components
- **Slop pattern:** Representing the exact same interaction type with different controls on the same screen (e.g., a Notifications screen using a toggle switch for *Bookings*, a checkbox for *Cancellations*, a `Yes` dropdown for *Reviews*, and an `On / Off` segmented control for *Payouts*).
- **Fix:** Pick one canonical component per interaction pattern and reuse it everywhere on the screen (e.g., four identical toggle switches for four binary notification settings). Consistency builds speed and trust.

### 39. Make It Feel Like One App
- **Slop pattern:** Sibling screens in the same product (e.g., `Classes`, `Bookings`, `My Profile`) looking like separate prototypes stitched together: different card border radii, mixed centered vs left-aligned headers, inconsistent heading sizes, mismatched row heights and divider rhythms, mixed `18:00` vs `6:00 PM` formats, and different button shapes, widths, and casing (`Book Class` pill vs `Add booking` rounded vs `Edit` square).
- **Fix:** Share one set of layout, spacing, typography, radius, formatting, and button tokens across every screen. Sibling views should align on the same header baseline, row rhythm, casing convention (sentence case), and button geometry so the whole product feels designed by one hand.

### 40. Critique It, Then Delete More
- **Slop pattern:** Stopping after the first cleanup pass while the screen still carries filler elements AI loves to generate:
  - Generic greeting banners (*"Welcome back, Sam. Here is what is happening today."*)
  - Decorative KPI summary cards sitting above a simple list (*128 Bookings*, *94% Occupancy*, *4.8 Rating*)
  - Premature filter pill bars (*All, Upcoming, Past, Canceled*) when the list is short or unfiltered
  - Noisy per-row metadata (*"Booked 3 days ago on the website"*)
- **Fix:** Run a mandatory second editing pass. Scrutinize every remaining element and ask: *"If I delete this, can the user still complete their job faster and with less friction?"* If yes, delete it. Leave only the screen title, the primary action, and the data that genuinely matters.
