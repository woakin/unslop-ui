# Unslop UI (Agent Skill)

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](./LICENSE)
[![SKILL.md](https://img.shields.io/badge/standard-SKILL.md-blue)](https://agentskills.io)
[![Version: 1.3.0](https://img.shields.io/badge/version-1.3.0-green.svg)](https://github.com/woakin/unslop-ui)
[![Agents](https://img.shields.io/badge/agents-Antigravity%20%7C%20Claude%20Code%20%7C%20Cursor%20%7C%20Codex-purple.svg)](https://github.com/vercel-labs/skills)

```bash
npx skills add woakin/unslop-ui
```

Pure Markdown, zero dependencies, works offline across any frontend stack or screenshot.

---

## Before & After

### 1. Landing Page (Visual Noise, Copy & Media)

| Before (Typical AI Output) | After (`unslop-ui`) |
| :---: | :---: |
| ![Alder Cycles before unslop-ui](./assets/landing-before.png) | ![Alder Cycles after unslop-ui](./assets/landing-after.png) |

**Removed:** purple/pink glows, grid background, eyebrow pill with fake live dot, buzzword headline (*"Seamlessly elevate..."*), two competing primary buttons with `→` arrows, invented `10,000+` / `99.9%` stats, fake SVG landscapes, colored left borders, `01/02/03` benefit numbers, and emojis/sparkles. **Applied:** one real photograph as visual anchor, concentric card corners, one primary button, plain specs, and a domain-specific palette and typeface.

### 2. SaaS Dashboard (UX, Data & System Discipline)

| Before (Typical AI Output) | After (`unslop-ui`) |
| :---: | :---: |
| ![Ledgerflow before unslop-ui](./assets/dashboard-before.png) | ![Ledgerflow after unslop-ui](./assets/dashboard-after.png) |

**Removed:** emoji sidebar, glowing AI assistant card, oversized `Good morning, Maya!` greeting, colored-left-border KPI cards with fake `Live` dots, detached `Quick actions` box with competing primary buttons, nested value borders, `•`/`|` separators, badges on normal rows, mixed date/currency formats, tiny `View` links, and an overlapping `Success!` toast. **Applied:** actionable header (`5 invoices`), monochrome icons, one primary button, full clickable hover-highlighted rows, inline `Send reminder` next to the overdue row, exception-only badge, consistent dates, and right-aligned `tabular-nums` currency.

---

## Why This Skill Exists

AI-generated interfaces are immediately recognizable: purple gradients, grid backgrounds, colored left borders on every card, emojis and sparkles masquerading as icons, fake pulsing live dots, eyebrow pills above headlines, invented `10,000+` metrics, generic `Submit` buttons, nested modals, and broken loading states.

Worse, trying to fix generic UI by sprinkling animations on top only creates **animated slop**.

**Unslop UI** enforces a strict **two-phase refinement pipeline**:

```text
[1. Red-Flag Sweep] -> [2. Phase 1: UNSLOP (40 Rules)] -> [3. Second Cut] -> [4. Phase 2: CRAFT (19 Details)] -> [5. Gate Check]
Scan code/UI for       Remove slop outright (no           "Critique it,      Apply ergonomics and tactile        Verify a11y, reduced
common AI tells.       half-measures).                    then delete more." micro-interactions where they fit.  motion & clean diff.
```

1. **Red-Flag Sweep & Phase 1 (Unslop: Subtract & Normalize):** Scan for mechanical AI-slop tells (`border-l-4`, `bg-gradient-to-`, `animate-pulse`, `Sparkles`, buzzwords, `whileInView`, multiple primary buttons) and remove them outright across 40 deduplicated rules (including universal optical defaults like concentric corners and right-aligned `tabular-nums`), then run a second deletion pass (**The Second Cut**).
2. **Phase 2 (Craft: Refine Selectively):** Only after the UI is clean, apply relevant interaction ergonomics (`safe triangle`, `hold to delete`, `optimistic updates`, `instant tooltips`) and spatial micro-feedback (`origin-aware menus`, `delete collapse`, `sliding tabs`, `checkmark draw`) matched to existing components, always respecting `prefers-reduced-motion`.

### Built-In Execution Guardrails

- **No half-measures:** Replaces glows with flat surfaces (not softer glows), buzzwords with plain nouns/verbs (not milder buzzwords), and removes badges on normal rows instead of turning them pastel.
- **Safe refactoring scope:** Preserves documented brand palettes, fonts, and icon sets during refactors (Mode A); applies greenfield palette/font guardrails only on new builds (Mode B); never installs surprise packages or rewrites out-of-scope files.
- **Clean diffs:** Removes unused icon imports and dead styles left behind after deletions, and runs existing typecheck, lint, or build checks when available.

---

## Two Working Modes

- **Audit & Refactor (Default):** Point your agent at existing components, pages, CSS, or screenshots (e.g., *"Unslop `src/components/Checkout.tsx`"*). It strips slop first, deletes non-essential filler on a second pass, preserves your existing brand tokens, and applies matching craft details.
- **Preventive Build Guardrails:** Invoke when creating a new UI from scratch (e.g., *"Build a settings page using unslop-ui"*). Phase 1 (including greenfield palette/font guardrails) acts as hard negative constraints during drafting so slop never enters the codebase.

---

## What Is Inside (59 Deduplicated Rules & Craft Details)

### Phase 1: Unslop (40 Rules)

**Visual Noise, Media & Copy** ([`references/unslop-visual-and-copy.md`](./references/unslop-visual-and-copy.md))
1. Use color only for meaning (no decorative colored left borders or rainbow tiles)
2. No glows or gradients
3. No grid backgrounds
4. Use fewer borders (no nested box-inside-box cages)
5. No emojis or sparkles (`✨`) as icons
6. No arrows (`→`) on buttons
7. Don't draw your photos
8. No fake live dots
9. No eyebrow labels
10. Badges are for exceptions
11. Avoid the beige AI clone template *(new builds only)*
12. Don't default to starter font and icons *(new builds only)*
13. One strong visual anchor *(landing & event pages only)*
14. Delete extra text and greetings
15. Write plain customer copy (no poetic fluff, AI buzzwords, or internal jargon)
16. Buttons name the action
17. Say what went wrong (never *"Oops! Something went wrong"*)
18. Avoid unusual characters (`¶`, `§`, em-dashes, ornamental quotes/ellipses)
19. No separator characters (`•`, `|`, `/`)
20. Number only real steps
21. Don't invent numbers
22. Format and align dates and numbers (one format, right-aligned, `tabular-nums`)

**UX, Layout Stability & System Consistency** ([`references/unslop-ux-and-stability.md`](./references/unslop-ux-and-stability.md))
23. Never nest modals
24. Make full rows clickable and highlight on hover
25. One primary button
26. Put controls next to what they change
27. No toast for the obvious
28. Keep filters in the URL
29. Follow expected placement conventions
30. No layout shift (CLS)
31. Use one skeleton (matching final geometry, no empty-state flashes)
32. Stop fading everything in (no scroll-triggered fade-in delays)
33. Fix your scrollbar (`scrollbar-gutter`, thin unobtrusive styling)
34. Keep every page the same width
35. Don't squeeze text
36. Align everything exactly
37. Group related things (distinct proximity spacing tiers)
38. Match nested corners (`outer_radius = inner_radius + padding`)
39. Use fewer font sizes (tight 3–4 size scale)
40. Reuse components and tokens across screens

*(Followed by **Step 3: The Second Cut**, "Critique it, then delete more", before entering Phase 2.)*

### Phase 2: UI Craft (19 Details)

**Interaction Ergonomics & Safety** ([`references/craft-ergonomics-and-optics.md`](./references/craft-ergonomics-and-optics.md))
1. Safe triangle (submenus)
2. Hold to delete (`2s` fill, `0.2s` drain)
3. Instant tooltips (delay once per toolbar group)
4. Optimistic updates (update first, sync in background, rollback on error)
5. Toast stack (collapse stack, expand on hover)
6. Avatar fan-out (expand on hover with names)
7. Swipe actions (hide repetitive per-row buttons)

**Spatial Continuity & Micro-Feedback** ([`references/craft-motion-and-feedback.md`](./references/craft-motion-and-feedback.md))
8. Origin-aware menus
9. Expand the element (shared-element transition)
10. Stage the focus (dim, blur, subtly shrink background behind modals)
11. Carousel depth (scale & contrast highlight active card)
12. Delete collapse (fade out, then smoothly close the gap)
13. Sliding tabs (gliding active indicator)
14. Pulse to confirm (remote badge feedback)
15. Blurred icon swap (copy -> checkmark)
16. Rolling numbers (odometer direction of change)
17. Drag lift (elevate dragged row, siblings make room)
18. Checkmark draw (spinner morphs into stroked checkmark)
19. Error shake (horizontal shake + clear error state)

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

### Structured Audit Output

Every audit or refactor produces a compact `Before -> After` report ordered by impact so you can review changes in seconds:

```markdown
## Unslop UI Review

- **Target:** `src/components/InvoiceCard.tsx`
- **Mode:** Audit Only
- **Summary:** Four competing primary buttons, AI buzzword copy, and nested card borders obscure the actual invoice total and send action.

### Phase 1: Unslop (Found, ordered by impact)

| Where | Rule | Before -> After |
| :--- | :--- | :--- |
| `InvoiceCard.tsx:48` | One primary button (#25) | 4 solid black buttons -> 1 primary (`Send invoice`) + 3 subtle secondary |
| `InvoiceCard.tsx:19` | Write plain customer copy (#15) | `"Seamlessly manage billing"` -> `"Invoice 2071"` |
| `InvoiceCard.tsx:31` | Format and align numbers (#22) | Left-aligned `"$900"` / `"2310$"` -> Right-aligned `tabular-nums` `"$900.00"` / `"$2,310.00"` |

### Second Cut (Recommended to Delete)
- **KPI banner above line items** (`InvoiceCard.tsx:12`): Duplicates totals already shown at the bottom.

### Phase 2: Craft (Suggested for Existing Components)
- **Blurred icon swap** (`Copy invoice link`): Cross-fade copy icon to checkmark on click.
- **Skipped:** Carousel depth, avatar fan-out, toast stack (no matching components).

### Gate Check
- **A11y & Motion:** `prefers-reduced-motion` fallback and keyboard focus verified.
- **Build / Cleanup:** N/A (audit only).
```

In audit-only mode, the agent finishes by offering two clear choices: apply **Phase 1 + Second Cut only**, or apply **Phase 1 + Phase 2 Craft**.

---

## Repository Structure

```text
unslop-ui/
├── SKILL.md
├── README.md
├── LICENSE
├── package.json
├── assets/
│   ├── landing-before.png
│   ├── landing-after.png
│   ├── dashboard-before.png
│   └── dashboard-after.png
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

This skill synthesizes, deduplicates, and structures visual UI design guidance originally demonstrated by:

- **[@gkurttech](https://x.com/gkurttech)**: *How to unslop your UI* ([Part 1](https://x.com/gkurttech/status/2136014514784989589), [Part 2](https://x.com/gkurttech/status/2136422260567314558), [Part 3](https://x.com/gkurttech/status/2137095387035128179), [Part 4](https://x.com/gkurttech/status/2137453999968153607) & [Part 5](https://x.com/gkurttech/status/2137800281685471526))
- **[@the_luckforest](https://x.com/the_luckforest)**: [*25 UI details AI won't do by default*](https://x.com/the_luckforest/status/2136038606888481261)

---

## License

[MIT](./LICENSE)
