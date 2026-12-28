# Phase 2B: Spatial Continuity & Tactile Micro-Feedback (16 Details)

Apply these details **selectively after Phase 1 (Unslop)** to give clean interfaces spatial logic and responsive tactile feedback.

**Mandatory Motion Guardrail:** Every transition and animation in this guide MUST respect `prefers-reduced-motion: reduce` (fall back to instant state updates or subtle opacity fades without scale/translate/shake motion). Never stack excessive animations on the same screen.

---

## Spatial Continuity & Layout Transitions (Details 10–17)

### 10. Origin-Aware Menus
- **Problem:** A dropdown or popover scales in from its own center (`transform-origin: center`), making it feel detached from the button that opened it.
- **Fix:** Anchor `transform-origin` to the trigger corner/edge (e.g., `top right` for a right-aligned trigger, `top left` for a left-aligned trigger, or `var(--radix-popper-transform-origin)` in Radix/Base UI) and animate subtly from `scale(0.95)` + `opacity: 0` to `scale(1)` + `opacity: 1` over `140ms–180ms` with an ease-out curve.

### 11. Expand the Element (Shared-Element Transition)
- **Problem:** Clicking a card cuts abruptly to a separate detail screen, breaking spatial orientation.
- **Fix:** Morph the clicked card's shared media and title smoothly into the detail view using the View Transitions API (`view-transition-name`) or a shared layout animation (FLIP / Framer Motion `layoutId`) so the user visually tracks where the detail view came from.

### 12. Stage the Focus
- **Problem:** A modal pops directly on top of an unchanged bright page, making foreground and background compete for attention.
- **Fix:** When a dialog opens, simultaneously:
  - Dim the backdrop (`rgba(0, 0, 0, 0.35)` to `0.5`).
  - Apply subtle backdrop blur (`backdrop-filter: blur(4px)`).
  - Optionally scale down the underlying page container slightly (`scale(0.98)`) so the modal clearly owns foreground focus.
- **Implementation note:** Because `transform: scale()` creates a new containing block for `position: fixed` descendants, always render the modal outside the scaled background wrapper (via a Portal or the native `<dialog>` top layer).

### 13. Dark Mode Wipe
- **Problem:** Toggling between light and dark themes flashes the whole screen instantaneously, which can feel harsh.
- **Fix:** When supported (`document.startViewTransition`), expand the new theme outward in a smooth circular `clip-path` wipe originating from the exact `(x, y)` center of the theme toggle button to the farthest viewport corner (`Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y))`). Always fall back to a normal instant toggle when unsupported or when `prefers-reduced-motion: reduce` is active.

### 14. Carousel Depth
- **Problem:** A horizontal carousel renders every card at identical size and contrast, giving no immediate visual cue about which item is active.
- **Fix:** Emphasize the active center card with slightly larger scale (`scale(1)` vs `scale(0.92)` for neighbors), crisper elevation, and full opacity while softly muting adjacent cards (`opacity: 0.65–0.8`). Pair with `scroll-snap-type: x mandatory` for clean card centering.

### 15. Delete Collapse
- **Problem:** Deleting an item from a list removes it immediately from the DOM, causing every row below it to snap upward in a jarring jump.
- **Fix:** Two-step exit:
  1. Fade the deleted row out (`opacity: 0`, ~`120ms–150ms`).
  2. Smoothly collapse its height/grid-row (`grid-template-rows: 1fr` -> `0fr`, ~`180ms–220ms`) so remaining rows glide upward cleanly to close the gap. Ensure the inner grid child sets `overflow: hidden; min-height: 0;` so it can collapse cleanly to zero height.

### 16. Sliding Tabs
- **Problem:** Switching segmented controls or tabs makes the active pill blink off one tab and snap onto another.
- **Fix:** Animate a single shared active indicator pill that glides horizontally (width + `translateX` or Framer Motion `layoutId`) from the previous tab to the selected tab (`180ms–240ms`, crisp ease-out or critically damped spring).

### 17. Staggered Entrance
- **Problem:** All elements of a freshly loaded hero, modal, or onboarding card appear simultaneously as one stiff block.
- **Fix:** Stagger child elements sequentially in reading order (media -> headline -> description -> CTA) with tight delays (`40ms–60ms` apart, subtle `6px–10px` upward travel + opacity fade). Keep total entrance duration under `400ms` so the UI never feels slow.
- **When to skip:** Skip on repeat dashboard visits, high-frequency data tables, or below-the-fold page sections on scroll (never hide scrolled content behind scroll-triggered fade-ins; see Phase 1 Rule #32 *Stop Fading Everything In*).

---

## Tactile & Visual Micro-Feedback (Details 18–25)

### 18. Pulse to Confirm
- **Problem:** Clicking an action button (e.g., `Add to cart`) updates a distant indicator (cart icon in the header) so subtly that the user wonders if the click registered.
- **Fix:** Trigger a **one-shot** scale pulse + expanding ring ripple (~`300ms`, plays once on click) on the remote badge/counter when the value updates, visually linking the click to its result. Never loop the pulse continuously (looping pulses violate Phase 1's *No fake live dots* rule).

### 19. Blurred Icon Swap
- **Problem:** Clicking `Copy link` snaps the icon abruptly from a copy icon to a checkmark, feeling stiff and abrupt.
- **Fix:** Cross-fade the outgoing and incoming icons using `opacity`, subtle scale (`0.85 -> 1`), and a brief blur (`filter: blur(4px) -> blur(0)`) over `150ms–200ms`, paired with the state text change (`Copy link` -> `Copied`) before cleanly reverting after ~`1.5s–2s`.

### 20. Rubber Band Scroll
- **Problem:** Reaching the top or bottom of a scrollable list stops dead with zero physical response, making touch or trackpad users momentarily wonder if the list froze.
- **Fix:** Preserve native platform overscroll elasticity (`overscroll-behavior: auto` or controlled spring overscroll on custom containers) instead of aggressively suppressing it unless scroll chaining to a parent viewport must be blocked.

### 21. Rolling Numbers
- **Problem:** Updating a live metric (`1,284` -> `1,392`) by swapping text immediately hides whether the metric went up or down.
- **Fix:** Combine `font-variant-numeric: tabular-nums` with vertical rolling digit reels (odometer animation) that scroll upward on increase and downward on decrease. Only animate digits that actually changed, and keep the visual reel `aria-hidden="true"` alongside a single screen-reader-accessible value (`aria-live="polite"`) so assistive tech does not read all intermediate digits.

### 22. Text Decode
- **Problem:** High-ceremony status moments (e.g., `Checking` -> `Access granted`) snap abruptly with no sense of resolution.
- **Fix:** Briefly scramble/decode characters left-to-right over `200ms–350ms` as the confirmed status resolves.
- **Restraint warning:** Use sparingly for deliberate, characterful status reveals (developer tools, auth verification, creative products). Never use on standard forms, navigation, errors, or readable paragraphs.

### 23. Drag Lift
- **Problem:** Dragging a reorderable list item feels flat, and sibling rows overlap awkwardly before snapping into place.
- **Fix:** On grab, elevate the dragged row (`scale(1.02)`, soft elevated drop shadow, higher `z-index`) while sibling rows animate smoothly out of the way to open a clear landing slot.

### 24. Checkmark Draw
- **Problem:** Completing a high-stakes action like a payment (`Paying $24.00`) abruptly swaps a spinner for plain text, leaving no emotional sense of completion.
- **Fix:** Morph the spinner ring into a solid confirmation circle and animate the SVG checkmark stroke (`pathLength="1"` with `stroke-dasharray: 1` and `stroke-dashoffset: 1 -> 0` over `250ms–350ms`) alongside the final state (`Paid $24.00`).

### 25. Error Shake
- **Problem:** Entering a wrong PIN, OTP code, or invalid credential displays a tiny muted text label (`Wrong code`) that users easily miss.
- **Fix:** Combine a brief horizontal shake keyframe (`±6px` decaying over `300ms–350ms`) with clear red border/text styling and an `aria-live="assertive"` error message so rejection is unmistakable.

```css
@keyframes error-shake {
  0%, 100% { transform: translateX(0); }
  20% { transform: translateX(-6px); }
  40% { transform: translateX(6px); }
  60% { transform: translateX(-4px); }
  80% { transform: translateX(4px); }
}

@media (prefers-reduced-motion: reduce) {
  .is-error-shake {
    animation: none;
  }
}
```
