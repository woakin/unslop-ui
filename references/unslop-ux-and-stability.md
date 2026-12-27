# Phase 1B: UX, Layout Stability & System Consistency (9 Rules)

Clean visuals fail if the underlying interaction structure, loading sequence, or component system is broken. Apply all 9 rules before entering Phase 2.

---

## Interaction Architecture (Rules 12–14)

### 12. Never Nest Modals
- **Slop pattern:** Opening a modal on top of another modal (e.g., *New event* -> *Add guests* -> *Create group* -> *Discard this group?*), creating stacked backdrops and trapped focus.
- **Fix:** Keep modal depth to a maximum of **1**. Resolve sub-tasks inline inside the single modal using a combobox, inline autocomplete with removable chips, collapsible section, or step transition within the same container. If a flow genuinely needs multiple rich views, make it a dedicated page or drawer instead of stacked dialogs.

### 13. Make the Full Row Clickable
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

### 14. Study Real Apps
- **Slop pattern:** Invented, unnatural element placement that ignores established user expectations (for example, showing `Total $64.00` at the top of a checkout screen above address and payment inputs, leaving the `Place order` button detached at the bottom).
- **Fix:** Anchor layout and information placement to proven real-world app conventions:
  - **Checkout:** Place order summary / `Total` directly above the `Place order` button so users verify the final amount at the point of commitment.
  - **Navigation:** Keep brand/back left, primary actions right, destructive actions separated from safe defaults.
  - **Forms:** Group related fields naturally and align labels consistently above inputs.
  - When unsure about a screen's layout, compare it mentally against 2–3 respected production apps in the same category rather than inventing a novel arrangement.

---

## Layout Stability & Loading Polish (Rules 15–17)

### 15. No Layout Shift
- **Slop pattern:** Images, embeds, banners, or async badges load after first paint and push titles, prices, inputs, and buttons downward (Cumulative Layout Shift / CLS), causing misclicks.
- **Fix:** Always reserve intrinsic dimensions before media loads:
  - Set explicit `width`/`height` attributes or CSS `aspect-ratio` (e.g., `aspect-ratio: 16 / 9`) on image containers.
  - Render a neutral placeholder box matching the exact final size while the asset loads.
  - Reserve fixed heights for async banners, error messages, or inline status indicators where layout stability matters.

### 16. Use One Skeleton
- **Slop pattern:** A loading view flashes through multiple inconsistent states before showing content (e.g., a 2x2 card grid skeleton -> a flash of *"No messages yet"* empty state -> a generic list of horizontal lines -> the actual avatar-and-message list).
- **Fix:** Render **one single loading skeleton** whose geometry closely mirrors the final loaded layout (e.g., circular avatar + two stacked text bars + right-aligned timestamp stub), then swap directly into the real content. Never flash an empty state while `isLoading` is still true.

### 17. Fix Your Scrollbar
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

---

## System & Editing Discipline (Rules 18–20)

### 18. Use Fewer Font Sizes
- **Slop pattern:** A single card or screen mixes 6–8 arbitrary font sizes (e.g., `66px`, `61px`, `47px`, `41px`, `34px`, `26px`, `22px`), destroying visual hierarchy and making the UI feel assembled by committee.
- **Fix:** Constrain each component or screen to a tight, intentional scale of **3 to 4 distinct font sizes** (e.g., Title, Body/Primary Value, Secondary/Metadata). Create additional distinction with weight (`400` vs `500`/`600`) and color contrast (primary ink vs muted ink) instead of inventing more sizes.

### 19. Reuse Components
- **Slop pattern:** Representing the exact same interaction type with different controls on the same screen (e.g., a Notifications screen using a toggle switch for *Bookings*, a checkbox for *Cancellations*, a `Yes` dropdown for *Reviews*, and an `On / Off` segmented control for *Payouts*).
- **Fix:** Pick one canonical component per interaction pattern and reuse it everywhere on the screen (e.g., four identical toggle switches for four binary notification settings). Consistency builds speed and trust.

### 20. Critique It, Then Delete More
- **Slop pattern:** Stopping after the first cleanup pass while the screen still carries filler elements AI loves to generate:
  - Generic greeting banners (*"Welcome back, Sam. Here is what is happening today."*)
  - Decorative KPI summary cards sitting above a simple list (*128 Bookings*, *94% Occupancy*, *4.8 Rating*)
  - Premature filter pill bars (*All, Upcoming, Past, Canceled*) when the list is short or unfiltered
  - Noisy per-row metadata (*"Booked 3 days ago on the website"*)
- **Fix:** Run a mandatory second editing pass. Scrutinize every remaining element and ask: *"If I delete this, can the user still complete their job faster and with less friction?"* If yes, delete it. Leave only the screen title, the primary action, and the data that genuinely matters.
