# Phase 1A: Visual Noise, Media & Copy Rules (17 Rules)

Strip visual clichés, fake media, and AI-generated copy tells before doing any interaction polish. Every rule below comes from real failure modes in AI-generated interfaces.

---

## Visual Restraint & Signal-to-Noise (Rules 1–10)

### 1. No Colored Left Borders
- **Slop pattern:** Lists, cards, or table rows decorated with thick, arbitrary colored vertical bars on the left (`border-l-4 border-blue-500`, cycling through yellow, green, purple, red) that carry no semantic meaning.
- **Fix:** Remove decorative accent strips. Use clean neutral rows with subtle horizontal dividers (`border-b border-neutral-200`) and adequate spacing. Only use a colored edge if it encodes a real, documented status category that users actively filter by.

### 2. No Glows or Gradients
- **Slop pattern:** Pricing cards, hero containers, or primary buttons wrapped in purple/pink/blue gradients, neon drop shadows, or blurred ambient halos (`bg-gradient-to-r from-purple-500 to-pink-500 shadow-purple-500/40`).
- **Fix:** Use flat, high-contrast neutral surfaces (clean white or soft gray with a 1px neutral border) and a solid, legible primary button (e.g., solid near-black or the product's single primary brand color). Let typography, alignment, and contrast establish hierarchy instead of glow effects.

### 3. Use Color Only for Meaning
- **Slop pattern:** Painting every row with arbitrary rainbow colors: multi-colored icon squares (purple, green, orange, blue, pink), color-coded subtitle labels (`Living room` in purple, `Bathroom` in green, `Hallway` in orange), rainbow status pills on routine items, and an unmotivated bright accent button.
- **Fix:** Default the interface to neutral surfaces, monochrome icons, neutral secondary text, and a restrained primary action. Reserve chromatic color strictly for meaningful states or urgent exceptions that need attention (for example, highlighting only `Water today` in soft red while keeping `Water Sunday`, `Water Jan 21`, and `Water Monday` as plain neutral text).

### 4. Use Fewer Borders
- **Slop pattern:** Nested "box inside box inside box" layouts where outer sections are bordered cards, every row inside has its own full rectangle border, and every individual value (`Flat rate`, `$0.21 per kWh`, `Mar 1, 2027`, `$84.10`) is wrapped in yet another bordered box or pill.
- **Fix:** Remove redundant borders and nested boxes. Use whitespace, clear section headings, clean column alignment, and at most subtle horizontal dividers between rows so the data breathes without visual cages.

### 5. Emoji Are Not Icons
- **Slop pattern:** Navigation menus, feature rows, settings lists, or empty states using Unicode emojis (`💰 Budget`, `🚀 Savings goals`, `🔥 Bills`, `📊 Reports`, `🎉 Shared with`, `⚙️ Settings`) in place of proper UI iconography.
- **Fix:** Replace every UI emoji with a single consistent monochrome vector icon set (e.g., Lucide, Heroicons, Tabler, Phosphor, or SF Symbols) using uniform size (16px–20px) and stroke weight. Emojis belong only in user-generated content (messages, reactions), never in application chrome.

### 6. Never Use the Sparkles Icon
- **Slop pattern:** Stamping the `✨` sparkles icon onto buttons and toolbars (`✨ Summarize`, `✨ Improve`, `✨ Shorten`) as a generic "AI feature" badge.
- **Fix:** Delete the sparkles icon everywhere. Let the button's plain verb describe the action (`Summarize`, `Improve`, `Shorten`). If an icon genuinely aids recognition, use a literal functional icon from the app's icon set, never sparkles.

### 7. Don't Draw Your Photos
- **Slop pattern:** Replacing real photography in cards, listings, or galleries (e.g., *City apartment*, *Log cabin*, *Lake house*) with AI-drawn SVG or CSS vector illustrations such as purple/blue/red wavy hills under a yellow circle sun.
- **Fix:** Use genuine photographs (real product shots, user-supplied photos, or curated photography assets with matching aspect ratios and `object-fit: cover`). Never ship crude inline SVG/CSS drawings pretending to be photos.

### 8. No Fake Live Dots
- **Slop pattern:** Pulsing green dots (`animate-pulse` / `animate-ping`) or a `Live` pill placed on every item in a list, including scheduled, past, or idle entries, or on dashboards that do not actually stream live data.
- **Fix:** Reserve active status dots strictly for entities that are genuinely live right now (e.g., an ongoing call that started 4 minutes ago). Remove the dot and any redundant `Live` header badge from upcoming, completed, or static items.

### 9. No Eyebrow Labels
- **Slop pattern:** Uppercase micro-pills with a tiny dot sitting above a hero or section headline (`• POTTERY, REIMAGINED`, `✨ NEXT-GEN WORKFLOW`, `INTRODUCING V2`).
- **Fix:** Delete the decorative eyebrow pill. Lead directly with a clear, specific headline that states what the user can do (*"Learn to throw a pot in six weeks"*). Only keep a small kicker above a heading when it provides real structural navigation context (such as a breadcrumb or category filter).

### 10. Badges Are for Exceptions
- **Slop pattern:** Every row in a list or table carries a colored pill badge (`Delivered`, `On time`, `On time`, `Delayed`, `On time`, `Delivered`), creating visual confetti where nothing stands out.
- **Fix:** Put badges **only on exceptions** that require attention (e.g., `Delayed` in red, `Failed`, `Overdue`). Communicate normal, expected states with plain secondary text (`Delivered Dec 18`, `Arrives Dec 23`).

---

## Copy & Data Discipline (Rules 11–17)

### 11. Delete Extra Text
- **Slop pattern:** Forms, dialogs, and cards stuffed with obvious explanatory text: subtitles repeating the title (*"Download a copy of your account history"*), helper paragraphs beneath every self-explanatory input (*"Choose the account you want to include"*, *"CSV works best for spreadsheets"*), and disclaimers beneath buttons (*"Clicking this button will start your export"*).
- **Fix:** Keep only the title, concise field labels (`Account`, `Dates`, `Format`), the inputs, and the action button. Add helper text only when there is a non-obvious constraint, side effect, or format rule the user could genuinely get wrong.

### 12. Write Plain Copy
- **Slop pattern:** Over-eager, poetic, or pseudo-clever AI copy in product UI (*"Your files, finally free"*, *"Let's go!"*, *"Room to breathe"*, *"Sleep well tonight"*, *"Better together, not apart"*, *"Goodbye, clutter!"*).
- **Fix:** Use plain, literal, everyday nouns and verbs that match the user's mental model:
  - *"Your files, finally free"* -> *"Files"*
  - *"Let's go!"* -> *"Upload files"*
  - *"Room to breathe"* -> *"Storage"*
  - *"Sleep well tonight"* -> *"Backups"*
  - *"Better together, not apart"* -> *"Shared folders"*
  - *"Goodbye, clutter!"* -> *"Deleted files"*

### 13. Delete AI Words
- **Slop pattern:** Headings and descriptions padded with hollow LLM buzzwords and hype modifiers (*seamlessly*, *unlock*, *effortless*, *game-changing*, *supercharge*, *elevate*, *cutting-edge*, *precision*, *revolutionize*, *streamline*, *empower*):
  - *"Seamlessly plan the week"*
  - *"Unlock effortless shift swaps"* / *"Staff trade shifts in a game-changing way"*
  - *"Supercharge your time off"* / *"Approve requests seamlessly from your phone"*
  - *"Elevate your payroll"* / *"Export hours with cutting-edge precision"*
- **Fix:** Cut every AI buzzword and empty adverb so only the concrete noun or action remains:
  - *"Plan the week"*
  - *"Shift swaps"* / *"Staff trade shifts"*
  - *"Time off"* / *"Approve requests from your phone"*
  - *"Payroll"* / *"Export hours"*

### 14. Buttons Name the Action
- **Slop pattern:** Vague, generic button labels (`Submit`, `OK`, `Confirm`, `Continue`, `Yes`) that force users to re-read surrounding copy to understand what happens on click.
- **Fix:** Name the exact verb and object on every button:
  - Invite a teacher -> `Send invite` (not `Submit`)
  - Spring term -> `Create term` (not `OK`)
  - Class 4B -> `Archive class` (not `Confirm`)
  - Delete project -> `Delete project` (not `Yes`)

### 15. Avoid Unusual Characters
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

### 16. Don't Invent Numbers
- **Slop pattern:** Fabricated vanity metrics injected by AI to fill hero sections or social proof bands (`10,000+ Happy customers`, `99.9% Uptime`, `10x Faster`, `500+ Integrations`, `4.9/5 Rating`).
- **Fix:** Delete every unverified or invented statistic. If real, verified metrics are not provided by the user, show concrete product substance instead (for example, a live preview of real domain items like inventory rows: `Oat milk: 6 left`, `Rye bread: 2 left`, `Eggs: Order today`). Never fabricate numbers to fill layout space.

### 17. Write Dates and Numbers One Way
- **Slop pattern:** Mixing multiple date or number formats within the same table, list, or view:
  - Dates: `Jan 4, 2027`, `01/05/27`, `2027-01-06`, `7th of January`, `Friday`
  - Amounts: `$1,250.00`, `980 USD`, `$1.4k`, `2310$`, `$ 615`
- **Fix:** Enforce one shared formatting helper (`Intl.DateTimeFormat` / `Intl.NumberFormat`) per data type across the entire view:
  - Dates: `Jan 4, 2027`, `Jan 5, 2027`, `Jan 6, 2027`, `Jan 7, 2027`, `Jan 8, 2027`
  - Amounts (right-aligned, uniform decimals): `$1,250.00`, `$980.00`, `$1,400.00`, `$2,310.00`, `$615.00`
