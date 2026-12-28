# Unslop UI (Agent Skill)

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](./LICENSE)
[![SKILL.md](https://img.shields.io/badge/standard-SKILL.md-blue)](https://agentskills.io)
[![Version: 1.2.0](https://img.shields.io/badge/version-1.2.0-green.svg)](https://github.com/woakin/unslop-ui)
[![Agents](https://img.shields.io/badge/agents-Antigravity%20%7C%20Claude%20Code%20%7C%20Cursor%20%7C%20Codex-purple.svg)](https://github.com/vercel-labs/skills)

```bash
npx skills add woakin/unslop-ui
```

Pure Markdown, zero dependencies, works offline across any frontend stack or screenshot.

---

## Why This Skill Exists

AI-generated interfaces are immediately recognizable: purple gradients, colored left borders on every card, emojis masquerading as icons, fake pulsing live dots, eyebrow pills above headlines, invented `10,000+` metrics, generic `Submit` buttons, nested modals, and broken loading states.

Worse, trying to fix generic UI by sprinkling animations on top only creates **animated slop**.

**Unslop UI** enforces a strict **two-phase refinement pipeline**:

```text
[Phase 1: UNSLOP (40 Rules)]   --->   [Second Cut]           --->   [Phase 2: CRAFT (25 Details)]
Strip visual clichés, extra           "Critique it, then            Apply optical precision and
copy, broken UX, layout shift.        delete more."                 tactile micro-interactions
                                                                    only where components fit.
```

1. **Phase 1 (Unslop: Subtract & Normalize):** Strip every AI cliché and structural flaw across 40 rules, then run a second deletion pass.
2. **Phase 2 (Craft: Refine Selectively):** Only after the UI is clean, apply relevant optical precision (`concentric corners`, `tabular-nums`) and tactile interaction details (`safe triangle`, `hold to delete`, `origin-aware menus`, `optimistic updates`, `instant tooltips`) matched to real components, always respecting `prefers-reduced-motion`.

---

## Two Working Modes

- **Audit & Refactor (Default):** Point your agent at existing components, pages, CSS, or screenshots (e.g., *"Unslop `src/components/Checkout.tsx`"*). It strips slop first, deletes non-essential filler on a second pass, and applies matching craft details.
- **Preventive Build Guardrails:** Invoke when creating a new UI from scratch (e.g., *"Build a settings page using unslop-ui"*). Phase 1 acts as hard negative constraints during drafting so slop never enters the codebase.

---

## What Is Inside (65 Rules & Craft Details)

### Phase 1: Unslop (40 Rules)

**Visual Noise, Media & Copy** ([`references/unslop-visual-and-copy.md`](./references/unslop-visual-and-copy.md))
1. No colored left borders
2. No glows or gradients
3. No grid backgrounds
4. Use color only for meaning
5. Use fewer borders
6. Emoji are not icons
7. Never use the sparkles icon
8. No arrows on buttons
9. Don't draw your photos
10. No fake live dots
11. No eyebrow labels
12. Badges are for exceptions
13. Delete extra text
14. Write plain copy
15. Delete AI words (*seamlessly*, *unlock*, *effortless*, *supercharge*, *elevate*, *cutting-edge*)
16. Use words customers know
17. Buttons name the action
18. Say what went wrong (never *"Oops! Something went wrong"*)
19. Avoid unusual characters (`¶`, `§`, em-dashes, ornamental quotes/ellipses)
20. Number only real steps
21. Don't invent numbers
22. Write dates and numbers one way
23. Line up your numbers (right-aligned columns)

**UX, Layout Stability & System Consistency** ([`references/unslop-ux-and-stability.md`](./references/unslop-ux-and-stability.md))
24. Never nest modals
25. Make the full row clickable
26. Highlight rows on hover
27. One primary button
28. No toast for the obvious
29. Study real apps
30. No layout shift (CLS)
31. Use one skeleton (matching final geometry, no empty-state flashes)
32. Stop fading everything in (no scroll-triggered fade-in delays)
33. Fix your scrollbar (`scrollbar-gutter`, thin unobtrusive styling)
34. Keep every page the same width
35. Align everything exactly
36. Match nested corners
37. Use fewer font sizes (tight 3–4 size scale)
38. Reuse components
39. Make it feel like one app
40. Critique it, then delete more

### Phase 2: UI Craft (25 Details)

**Ergonomics, Safety & Optical Precision** ([`references/craft-ergonomics-and-optics.md`](./references/craft-ergonomics-and-optics.md))
1. Concentric corners (`outer_radius = inner_radius + padding`)
2. Tabular numbers (`font-variant-numeric: tabular-nums`)
3. Safe triangle (submenus)
4. Hold to delete (`2s` fill, `0.2s` drain)
5. Instant tooltips (delay once per toolbar group)
6. Optimistic updates (update first, sync in background, rollback on error)
7. Toast stack (collapse stack, expand on hover)
8. Avatar fan-out (expand on hover with names)
9. Swipe actions (hide repetitive per-row buttons)

**Spatial Continuity & Micro-Feedback** ([`references/craft-motion-and-feedback.md`](./references/craft-motion-and-feedback.md))
10. Origin-aware menus
11. Expand the element (shared-element transition)
12. Stage the focus (dim, blur, subtly shrink background behind modals)
13. Dark mode wipe (circular reveal from toggle button)
14. Carousel depth (scale & contrast highlight active card)
15. Delete collapse (fade out, then smoothly close the gap)
16. Sliding tabs (gliding active indicator)
17. Staggered entrance (sequential reveal in reading order)
18. Pulse to confirm (remote badge feedback)
19. Blurred icon swap (copy -> checkmark)
20. Rubber band scroll (overscroll boundary feedback)
21. Rolling numbers (odometer direction of change)
22. Text decode (sparingly for deliberate status reveals)
23. Drag lift (elevate dragged row, siblings make room)
24. Checkmark draw (spinner morphs into stroked checkmark)
25. Error shake (horizontal shake + clear error state)

---

## Installation

### One-line install (recommended)

```bash
npx skills add woakin/unslop-ui
```

The [Skills CLI](https://github.com/vercel-labs/skills) detects your agent environment and installs the skill automatically.

**Supported agents:** Antigravity, Claude Code, Cursor, Codex, Gemini CLI, Copilot, Cline, Aider.

### Manual install

```bash
git clone https://github.com/woakin/unslop-ui.git
```

| Agent | Where to place it |
| :--- | :--- |
| **Antigravity** | `.agents/skills/unslop-ui/` or `~/.gemini/config/skills/unslop-ui/` |
| **Claude Code** | `.claude/skills/unslop-ui/` |
| **Cursor** | Reference `SKILL.md` in `.cursor/rules/` or mention `@SKILL.md` |
| **Custom LLM** | Load `SKILL.md` and `references/*.md` into your system prompt |

---

## Example Prompts

- *"Unslop `src/app/dashboard/page.tsx` and apply Phase 2 polish where appropriate."*
- *"Audit this screenshot for AI slop and list concrete code changes."*
- *"Refactor our checkout modal using `unslop-ui`."*
- *"Build a notifications settings screen following `unslop-ui` guardrails."*

---

## Repository Structure

```text
unslop-ui/
├── SKILL.md
├── README.md
├── LICENSE
├── package.json
├── references/
│   ├── unslop-visual-and-copy.md
│   ├── unslop-ux-and-stability.md
│   ├── craft-ergonomics-and-optics.md
│   └── craft-motion-and-feedback.md
├── scripts/
│   └── validate-skill.mjs
└── .github/
    └── workflows/
        └── validate.yml
```

Run local validation:

```bash
npm test
```

---

## Credits & Inspiration

This skill synthesizes and structures visual UI design guidance originally demonstrated by:

- **[@gkurttech](https://x.com/gkurttech)**: *How to unslop your UI* ([Part 1](https://x.com/gkurttech/status/2136014514784989589), [Part 2](https://x.com/gkurttech/status/2136422260567314558), [Part 3](https://x.com/gkurttech/status/2137095387035128179) & [Part 4](https://x.com/gkurttech/status/2137453999968153607))
- **[@the_luckforest](https://x.com/the_luckforest)**: [*25 UI details AI won't do by default*](https://x.com/the_luckforest/status/2136038606888481261)

---

## License

[MIT](./LICENSE)
