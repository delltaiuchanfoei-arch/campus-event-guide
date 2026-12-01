# Design Direction

## Design Inspiration URL

https://designmd.ai/chef/minidash — MiniDash by @chef.

One-line summary: "MiniDash is a widget-like, compact design system engineered for mobile dashboard and widget-style apps... indigo-teal-amber palette... optimized for dense data display on constrained mobile viewports."

Used as inspiration only. No MiniDash brand, logo, widget names, copy, or preview imagery is copied.

## What We Borrow

- Layout: card-first composition, with each schedule item and each summary block living in a distinct white surface on the light-gray app canvas.
- Spacing: 4px base unit, compact but breathable — 8/12/16px internal padding, 12px gaps between cards.
- Color mood: indigo as the primary action color, teal for positive/done states, amber for "tight gap" warnings, red only for true overlaps.
- Typography feel: Inter for headings and labels, DM Sans for body and metadata; small but legible, never below 12px body text.
- Card/button style: rounded 10–12px cards with a very light shadow; solid primary button plus a quiet ghost secondary button.
- Mobile feel: designed phone-first; the single column is the default, not a fallback.

## What We Do Not Copy

- Brand/logo: no MiniDash name, wordmark, or logo; watermark-free; no "MiniDash" strings anywhere in the UI.
- Content/copy: no MiniDash descriptions, marketing lines, or component sample text.
- Testimonials/stats: no fabricated users, testimonials, downloads, or "used by" claims.
- Photos/private identity: no MiniDash preview screenshots, no third-party photography, no faces.
- Exact layout if it would look like a clone: we do not reproduce its widget gallery, drag-and-drop grid, or metric widget set. We take the calm compact card rhythm only.

## Visual Mood

Calm, organized, compact, personal, trustworthy.

## Layout Rules

Browser-local tool layout, single page:

1. **Header (sticky, compact)**
   - Left: page title "Schedule" and today's date in caption size.
   - Right: small count chip "N today".
   - Height under ~64px; no hero, no marketing copy.

2. **Primary action area — "Add item" form**
   - Card at the top of the main column, directly under the header, so "quickly add" is the first reachable action.
   - Fields in this order: Title, Date, Start, End (side by side on desktop, stacked on mobile), Notes (optional, full width).
   - Primary submit button "Add item" (indigo). Secondary ghost "Cancel" appears only in edit mode.
   - Inline validation under each field (e.g. "End time must be after start").

3. **Warning strip — gap/overlap insights**
   - Sits between the form and the list.
   - One card per warning pair, white surface with a left accent border: amber for "tight gap", red for "overlap".
   - Each row: item names plus concrete time detail ("Math class ends 09:50, next starts 10:00 — 10 min gap").
   - Hidden entirely when there are no warnings (no empty placeholder card).

4. **Item list — Today / All tabs**
   - Two small pill tabs: "Today" (default) and "All".
   - Items are cards grouped under a date label when in "All".
   - Each item card: title (subhead), time range in DM Sans, notes as secondary text, done chip, and right-aligned actions (Edit, Delete).

5. **Empty state**
   - When no items exist: one centered card with a short line and a single "Add your first item" button that focuses the Title field.
   - When "Today" is empty but items exist: a short line plus a "View all" ghost button.

6. **Footer proof line**
   - Small caption: "Saved in this browser only." — reinforces the refresh-persistence expectation honestly.

## Color / Contrast Rules

- Canvas: `#F3F4F6`. Surfaces: `#FFFFFF`.
- Text primary: `#111827`; secondary: `#4B5563`; muted: `#6B7280`.
- Primary (indigo): `#6366F1` with white text; hover `#4F46E5`.
- Positive/done (teal): `#14B8A6` fill with dark text, or teal text on a `#CCFBF1` chip.
- Warning (amber): `#F59E0B` accent and `#FFFBEB` chip background with `#92400E` text.
- Error/overlap (red): `#EF4444` accent and `#FEF2F2` chip with `#991B1B` text.
- Borders: `#E5E7EB`; never rely on color alone — pair every warning color with an icon or label ("Tight gap", "Overlaps").
- Body text must meet at least 4.5:1 against its surface; small caption text uses `#4B5563`, not lighter.

## Typography Feel

Calm and functional. Inter (600/700) for the page title, card titles, and tabs; DM Sans (400/500) for body, times, and notes. Sizes: display 28/700 (only the page title), subhead 17/600 for item titles, body 14/400, caption 12/500. Line height 1.4 for body, 1.2 for headings. No all-caps body text; overline labels (e.g. "TODAY") at 11px with 0.04em letter spacing only as section labels.

## Component Style

- **Buttons**: Primary = solid indigo, 10px radius, 36–40px tall, 14px/600 label. Secondary/Ghost = transparent with `#E5E7EB` border and dark text. Destructive in-row action = text button in `#DC2626`, revealed as a small icon+label, not a giant red block.
- **Cards**: white, 12px radius, 1px `#E5E7EB` border, shadow `0 1px 2px rgba(17,24,39,0.06)`. No heavy drop shadows. Left accent border (3px) reserved for warning cards.
- **Inputs**: 36–40px tall, 8px radius, 1px `#E5E7EB` border, focus ring 2px `#6366F1` at 40% opacity. Labels above inputs, always visible (no placeholder-as-label).
- **Status chips**: small pills, 11–12px/600, 6px radius — "Done" (teal), "Tight gap" (amber), "Overlaps" (red). Include a tiny glyph so the meaning survives color blindness.
- **Tabs**: two pill buttons; active = white surface with border and dark text, inactive = transparent with muted text.

## Mobile Rules

- Default layout is one column at every width up to 640px.
- Order on phone: Header → Add form → Warnings → Tabs → Items. The add form must be visible without scrolling past the fold on a 375px viewport (Title and Date reachable, Start/End just below).
- Start and End stack vertically below 480px; they sit side by side above that.
- Item card actions move under the item text on narrow widths instead of shrinking.
- Tap targets at least 40px tall; the done checkbox and delete button get extra padding.
- No horizontal scrolling at 320px. Long titles wrap, they are never truncated with ellipsis mid-word.

## Accessibility Basics

- Readable contrast: body text 4.5:1 minimum, large headings 3:1 minimum.
- Visible focus states: 2px indigo focus ring on all interactive elements, never removed without a replacement.
- Buttons and inputs have real labels; the done checkbox has an accessible name like "Mark Math class as done".
- No tiny tap targets: minimum 40px for primary controls.
- Warnings are announced in text, not only color.
- Form errors are tied to their fields and readable by screen readers (inline text under the field).
- Native `<input type="date">` and `<input type="time">` are used so mobile pickers work.

## Anti-Slop Rules

- No fake logos.
- No fake testimonials.
- No fake stats unless clearly marked sample — in this tool there are no stats at all, only real counts of the user's own items.
- No "lorem ipsum" in final proof; all placeholder text is real guidance ("Add your first item").
- No random gradient blobs, glassmorphism, glowing borders, or particles.
- No fake trend arrows, sparklines, or "AI-powered" badges — the insights are plain time math.
- No copying MiniDash branding, widget gallery, or preview art.
- One clear primary action: "Add item".
- Readable on phone width, no horizontal scroll.
- No dark-mode toggle, no theme switcher, no settings screen in version one.

## Design Verification Checklist

- [ ] The first screen matches the intended mood: calm, compact, organized, card-based.
- [ ] The add form is the first reachable action and works at 375px without horizontal scroll.
- [ ] Warning cards use text labels plus color, never color alone.
- [ ] The done state is visibly distinct from the active state.
- [ ] Delete is available but not visually louder than the item content.
- [ ] The empty state offers exactly one next action.
- [ ] Mobile width is readable and stacked correctly.
- [ ] Nothing clones MiniDash branding, copy, or widget layout.
- [ ] No fake claims, charts, or generic AI decoration.
- [ ] The "Saved in this browser only" proof line is present.
