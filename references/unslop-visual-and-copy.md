# Phase 1A: Visual Noise, Media & Copy Rules (22 Rules)

Strip visual clichés, fake media, and AI-generated copy tells before doing any interaction polish. Every rule below targets a concrete, high-frequency failure mode in AI-generated interfaces.

---

## Visual Restraint & Media (Rules 1–10)

### 1. Use Color Only for Meaning
- **Slop pattern:** Using color as arbitrary decoration: thick colored left borders cycling across cards or rows (`border-l-4 border-blue-500`, yellow, green, purple, red), rainbow icon tiles, color-coded neutral labels (`Living room` in purple, `Bathroom` in green), or an unmotivated bright accent button.
- **Fix:** Default to neutral surfaces, subtle horizontal dividers (`border-b border-neutral-200`), monochrome icons, neutral secondary text, and a restrained primary button. Reserve chromatic color strictly for meaningful states or urgent exceptions that require attention (for example, highlighting only `Water today` in soft red while keeping `Water Sunday` and `Water Jan 21` as plain neutral text, or encoding a real status category users filter by).

### 2. No Glows or Gradients
- **Slop pattern:** Pricing cards, hero containers, or primary buttons wrapped in purple/pink/blue gradients, neon drop shadows, or blurred ambient halos (`bg-gradient-to-r from-purple-500 to-pink-500 shadow-purple-500/40`).
- **Fix:** Use flat, high-contrast neutral surfaces (clean white or soft gray with a 1px neutral border) and a solid, legible primary button (solid near-black or the product's single primary brand color). Let typography, alignment, and contrast establish hierarchy instead of glow effects.

### 3. No Grid Backgrounds
- **Slop pattern:** Hero sections, marketing cards, or landing pages overlaid on faint graph-paper lines, blueprint grids, or decorative dot-matrix backgrounds (`background-image: linear-gradient(...)` repeating squares) behind headings and CTAs.
- **Fix:** Remove decorative grid and dot-matrix background patterns. Place crisp typography and actions on a clean, solid neutral surface unless the product is literally a canvas, diagramming tool, or coordinate editor.

### 4. Use Fewer Borders
- **Slop pattern:** Nested "box inside box inside box" layouts where outer sections are bordered cards, every row inside has its own full rectangle border, and every individual value (`Flat rate`, `$0.21 per kWh`, `Mar 1, 2027`, `$84.10`) is wrapped in yet another bordered box or pill.
- **Fix:** Remove redundant borders and nested boxes. Use whitespace, clear section headings, clean column alignment, and at most subtle horizontal dividers between rows so data breathes without visual cages.

### 5. No Emojis or Sparkles as Icons
- **Slop pattern:** Using Unicode emojis in navigation or settings chrome (`💰 Budget`, `🚀 Savings goals`, `🔥 Bills`, `⚙️ Settings`) or stamping the `✨` sparkles icon onto buttons (`✨ Summarize`, `✨ Improve`, `✨ Shorten`) as a generic "AI feature" badge.
- **Fix:** Remove every UI emoji and sparkles icon. Replace functional chrome icons with a single consistent monochrome vector icon set at uniform size (16px–20px) and stroke weight, and let plain action verbs (`Summarize`, `Improve`, `Shorten`) speak for themselves. Emojis belong only in user-generated content (messages, reactions).

### 6. No Arrows on Buttons
- **Slop pattern:** Appending decorative right arrows (`→`) to standard action buttons (`Book now →`, `Get a quote →`, `Visit our shop →`) across heroes, cards, and footers.
- **Fix:** Strip decorative arrows from regular buttons (`Book now`, `Get a quote`). Keep subtle trailing chevrons (`>`) for navigable list rows, and style external destinations as plain links with an external-link icon (`Visit our shop ↗`) instead of arrow-padded buttons.

### 7. Don't Draw Your Photos
- **Slop pattern:** Replacing real photography in cards, listings, or galleries (e.g., *City apartment*, *Log cabin*, *Lake house*) with AI-drawn SVG or CSS vector illustrations such as purple/blue/red wavy hills under a yellow circle sun.
- **Fix:** Use genuine photographs (real product shots, user-supplied photos, or curated photography assets with matching aspect ratios and `object-fit: cover`). Never ship crude inline SVG/CSS drawings pretending to be photos.

### 8. No Fake Live Dots
- **Slop pattern:** Pulsing green dots (`animate-pulse` / `animate-ping`) or a `Live` pill placed on every item in a list, including scheduled, past, or idle entries, or on dashboards that do not actually stream live data.
- **Fix:** Reserve active status dots strictly for entities that are genuinely live right now (e.g., an ongoing call that started 4 minutes ago). Remove the dot and any redundant `Live` header badge from upcoming, completed, or static items.

### 9. No Eyebrow Labels
- **Slop pattern:** Uppercase micro-pills with a tiny dot sitting above a hero or section headline (`• POTTERY, REIMAGINED`, `✨ NEXT-GEN WORKFLOW`, `INTRODUCING V2`).
- **Fix:** Delete the decorative eyebrow pill. Lead directly with a clear, specific headline that states what the user can do (*"Learn to throw a pot in six weeks"*). Keep a small kicker above a heading only when it provides real navigation context (such as a breadcrumb or category filter).

### 10. Badges Are for Exceptions
- **Slop pattern:** Every row in a list or table carries a colored pill badge (`Delivered`, `On time`, `On time`, `Delayed`, `On time`, `Delivered`), creating visual confetti where nothing stands out.
- **Fix:** Put badges **only on exceptions** that require attention (e.g., `Delayed` in red, `Failed`, `Overdue`). Communicate normal, expected states with plain secondary text (`Delivered Dec 18`, `Arrives Dec 23`).

---

## Visual Direction: New Builds & Marketing Pages Only (Rules 11–13)

*Apply Rules 11–13 only when creating unbranded screens from scratch (Mode B) or marketing/event views. In Mode A refactors, preserve the existing product's documented brand palette, fonts, and icons.*

### 11. Avoid the Beige AI Clone Template (New Builds Only)
- **Slop pattern:** Reaching for the "tasteful AI" clone template on every new project: warm cream/beige background, generic editorial serif headline, terracotta/burnt-orange CTA pill, and two quiet KPI numbers at the bottom, making unrelated products look identical.
- **Fix:** Give a new product a palette, type voice, and graphic language rooted in its actual domain (for example, deep court green and lime for a tennis club, industrial red for a hardware store, or crisp high-contrast ink for a financial tool). Restraint does not mean default beige.

### 12. Don't Default to Starter Font and Icons (New Builds Only)
- **Slop pattern:** Shipping every greenfield app with the exact default AI starter stack (default Inter/system sans-serif paired with default thin-stroke Lucide icons).
- **Fix:** Choose an intentional typeface that fits the product's personality and pair it with a distinct icon family or consistent stroke weight (e.g., Phosphor, Tabler, Heroicons, SF Symbols, or custom-weight icons) so the interface does not look mass-produced.

### 13. One Strong Visual Anchor (Landing & Event Pages Only)
- **Slop pattern:** Landing, event, or editorial detail pages rendered as an unbroken wall of text blocks (`What you will see`, `What to bring`, `Getting here`, `If it is cloudy`) with no visual focal point.
- **Fix:** Anchor the view with **one strong, subject-relevant photograph** paired cleanly with the headline, primary CTA, and essential key facts. Never invent decorative hero photos on dashboards, settings screens, forms, or dense data tables.

---

## Copy & Data Discipline (Rules 14–22)

### 14. Delete Extra Text and Greetings
- **Slop pattern:** Forms, cards, and dashboards stuffed with obvious filler: subtitles repeating the title (*"Download a copy of your account history"*), self-explanatory field helpers (*"Choose the account you want to include"*), button disclaimers (*"Clicking this button will start your export"*), and oversized personal greetings (`Good morning, Dave! 👋`, *"Here's what's happening today."*) pushing real work below the fold.
- **Fix:** Keep only the actionable title (e.g., `5 repairs today`), concise field labels (`Account`, `Dates`, `Format`), inputs, and the action button. Add helper text only for non-obvious constraints, side effects, or format rules users could genuinely get wrong.

### 15. Write Plain Customer Copy
- **Slop pattern:** Three AI/internal copy habits that distance the UI from real users:
  - *Poetic or over-eager copy:* `"Your files, finally free"`, `"Let's go!"`, `"Room to breathe"`, `"Sleep well tonight"`, `"Goodbye, clutter!"`
  - *Hollow LLM buzzwords:* *seamlessly*, *unlock*, *effortless*, *game-changing*, *supercharge*, *elevate*, *cutting-edge*, *precision*, *revolutionize*, *streamline* (`"Seamlessly plan the week"`, `"Unlock effortless shift swaps"`, `"Elevate your payroll"`)
  - *Internal or engineering jargon:* `Utilize`, `Unit-01`, `Umbilical cable: DISCONNECTED`, `Internal battery: 04:58`, `A.T. Field: DETECTED`, `Initiate retrieval`
- **Fix:** Use plain, literal words the customer actually uses:
  - Poetic -> Literal: `"Files"`, `"Upload files"`, `"Storage"`, `"Backups"`, `"Deleted files"`
  - Buzzwords -> Direct: `"Plan the week"`, `"Shift swaps"`, `"Staff trade shifts"`, `"Payroll"`, `"Export hours"`
  - Jargon -> Everyday: `Living room vacuum`, `Charger: Unplugged`, `Battery: 5 minutes left`, `Blocked by: A chair`, `Send home`, `Use`

### 16. Buttons Name the Action
- **Slop pattern:** Vague, generic button labels (`Submit`, `OK`, `Confirm`, `Continue`, `Yes`) that force users to re-read surrounding copy to understand what happens on click.
- **Fix:** Name the exact verb and object on every button:
  - Invite a teacher -> `Send invite` (not `Submit`)
  - Spring term -> `Create term` (not `OK`)
  - Class 4B -> `Archive class` (not `Confirm`)
  - Delete project -> `Delete project` (not `Yes`)

### 17. Say What Went Wrong
- **Slop pattern:** Vague, cute, or helpless error states (`Oops! Something went wrong. Please try again later.`) paired with a generic `Try again` button that cannot resolve the underlying failure.
- **Fix:** Name the exact cause, highlight the specific offending field or item, tell the user how to resolve it, and point the primary button directly at the recovery action:
  - Highlight the expired card (`Visa ending in 4417`, `Expires 11/26`) in red.
  - Message: `Your card expired in November. Pay with another card.`
  - Primary action: `Change card` (not `Try again`).

### 18. Avoid Unusual Characters
- **Slop pattern:** Ornamental, legal, or LLM-signature punctuation and symbols scattered across interface copy:
  - Pilcrows (`¶ Returns`) and section signs (`§ 1 How to send it back`)
  - Decorative curly quotes around UI element names (`Press “Return” next to your order`)
  - Em-dashes used as a crutch (`On your card in 3 days — often sooner`, `We do — both ways`)
  - Trailing ellipses used for casual pauses (`Write to us… we'll reply today`)
- **Fix:** Use standard everyday punctuation (commas, periods, simple conjunctions) and plain wording:
  - `Returns` / `How to send it back`
  - `Press Return next to your order`
  - `On your card in 3 days, often sooner`
  - `We do, both ways`
  - `Write to us, and we'll reply today`

### 19. No Separator Characters
- **Slop pattern:** Packing row metadata into inline text strings glued together with middots (`•`), pipes (`|`), or slashes (`/`), such as `2 beds • 64 m² | Floor 3 | $1,450 per month • Free from Feb 1`, making every row jagged and hard to scan vertically.
- **Fix:** Remove separator characters and let layout do the separating: align attributes into clean vertical columns (e.g., `2 beds`, `64 m²`, `Floor 3` in consistent left tracks, and `$1,450 per month` above `Free from Feb 1` right-aligned on the right).

### 20. Number Only Real Steps
- **Slop pattern:** Decorating unordered feature lists, benefits, or selling points with oversized `01`, `02`, `03` prefixes (*Why Boxwood*: `01 Careful packing`, `02 Free storage`, `03 Weekend moves`), which dilutes genuine numbered workflows elsewhere on the page.
- **Fix:** Strip numbers from unordered lists of benefits or features. Reserve step numbers (`1`, `2`, `3`) strictly for true sequential procedures where order matters (*How it works*: `1 Pick a date`, `2 Pack your boxes`, `3 We carry them`), and give those real step markers clear contrast.

### 21. Don't Invent Numbers
- **Slop pattern:** Fabricated vanity metrics injected by AI to fill hero sections or social proof bands (`10,000+ Happy customers`, `99.9% Uptime`, `10x Faster`, `500+ Integrations`, `4.9/5 Rating`).
- **Fix:** Delete every unverified or invented statistic. If real, verified metrics are not provided by the user, show concrete product substance instead (for example, real domain rows like `Oat milk: 6 left`, `Rye bread: 2 left`, `Eggs: Order today`). Never fabricate numbers to fill layout space.

### 22. Format and Align Dates and Numbers
- **Slop pattern:** Mixing multiple formats in one view (`Jan 4, 2027`, `01/05/27`, `2027-01-06`, `Friday` or `$1,250.00`, `980 USD`, `$1.4k`, `2310$`), left-aligning numeric columns so decimal points are jagged, or using proportional digits that jitter horizontally on live updates.
- **Fix:** Enforce one shared formatting helper (`Intl.DateTimeFormat` / `Intl.NumberFormat`) with uniform decimals, right-align every numeric column, and apply tabular numerals to all dynamic numbers, prices, timers, and numeric tables:

```css
.numeric-cell {
  text-align: right;
  font-variant-numeric: tabular-nums;
}
```
(In Tailwind: `text-right tabular-nums`.)
