# Build Blueprint

## Source Files

- `project-brief.md` (confirmed)
- `architecture.md` (confirmed)
- `design.md` (confirmed, specific)
- `build-status.md` (progress tracker)

## Project Identity

- Name: Personal Schedule Assistant (folder `campus-event-guide`)
- Owner: one learner, personal use
- One-sentence concept: a single-page browser-local schedule assistant where one person adds, edits, and deletes their own schedule items, sees today's items, and gets simple time-gap warnings.

## Build Shape

Browser-local tool. One data type (`ScheduleItem`), persisted in `localStorage`, no backend.

## Version-One Promise

On a phone or desktop browser, the user can:

1. add a schedule item (title, date, start, end, notes);
2. edit it, mark it done, or delete it;
3. see today's items in time order;
4. see a text warning when two of today's items overlap or leave too little gap;
5. close the browser, reopen it, and find every item still there.

That is the whole promise.

## Scope Lock

### Now

- One `ScheduleItem` type with 5 user fields (title, date, start, end, notes) plus `id` and `done`.
- Add flow with validation (required fields, end after start).
- Edit flow reusing the same form.
- Delete flow with confirmation.
- Done toggle.
- Today view (default) and All view.
- Rule-based gap detection: overlap and short-gap, default minimum gap 15 minutes.
- `localStorage` persistence at key `campus-event-guide:items`.
- Empty states (no items; today empty).
- Mobile-first responsive layout per `design.md`.

### Later

- Adjustable minimum gap.
- This-week view.
- Keyword filter.
- Export/import JSON.

### Never

- Accounts, login, passwords.
- AI model / chatbot / LLM API.
- Push notifications, email, service workers.
- Backend, database, cloud sync.
- Live APIs, API keys, external calendar sync.
- Payments.
- Drag-and-drop widget customization.

## Architecture Summary

- Vite + React + plain CSS, JavaScript.
- `App.jsx` owns `items`, `editingId`, `view`.
- Pure helpers split into `lib/storage.js` (localStorage only), `lib/schedule.js` (CRUD, sorting, filtering, gap detection), `lib/time.js` (time parsing and arithmetic).
- Components: `ScheduleForm`, `TodayView`, `ScheduleList`, `ScheduleItem`, `GapWarnings`, `EmptyState`.
- Warnings are computed from `todayItems` on every render; nothing warning-related is stored.

## Data / State / Storage Rules

`ScheduleItem`:

| Field | Type | Rule |
| --- | --- | --- |
| `id` | string | `crypto.randomUUID()` when available, else `Date.now() + random` |
| `title` | string | trimmed, required, max 80 chars |
| `date` | string | `YYYY-MM-DD`, required |
| `start` | string | `HH:MM`, required |
| `end` | string | `HH:MM`, required, must be later than `start` |
| `notes` | string | optional, trimmed, max 200 chars |
| `done` | boolean | defaults `false` |

App state:

- `items: ScheduleItem[]`
- `editingId: string | null`
- `view: "today" | "all"`

Storage:

- Key: `campus-event-guide:items`
- Load once on mount; guard each stored object for required fields, drop invalid ones.
- Save in a React effect whenever `items` changes.
- Never store `editingId` or `view`.

Gap rules:

- Sort items by `start`.
- For each adjacent pair: if `nextStart < prevEnd` → overlap warning. Else if `nextStart - prevEnd < 15` → tight-gap warning.
- Warning text always names both items and shows concrete minutes.
- Item with `done === true` still participates (a completed item still occupies its time slot).

## Design Direction Summary

Source: https://designmd.ai/chef/minidash (inspiration only).

Borrow:

- compact white cards on a `#F3F4F6` canvas;
- 4px spacing base with 8/12/16px padding steps;
- indigo `#6366F1` primary, teal `#14B8A6` done, amber `#F59E0B` tight gap, red `#EF4444` overlap;
- Inter for headings/labels, DM Sans for body, no text below 12px;
- light 1px borders and single subtle shadow;
- calm, organized, personal mood; phone-first single column.

Do not copy:

- MiniDash name, logo, wordmark, or preview art;
- MiniDash widget gallery, drag-and-drop grid, metric widgets, sparklines;
- its marketing copy or sample text;
- any fake stats, testimonials, or "AI-powered" badges.

Required layout order: sticky compact header → Add item form → warnings strip → Today/All tabs → item cards → footer proof line "Saved in this browser only."

## Implementation Rules

- Plain CSS only, one `src/styles.css`. No Tailwind, no CSS-in-JS, no UI kit.
- No new runtime dependencies beyond React itself. Vite is a dev dependency.
- Fonts: load Inter and DM Sans once in `index.html` via Google Fonts `<link>`. If offline proof is needed, fall back to system sans-serif — do not block the build on font loading.
- No inline styles except for dynamic values that CSS classes cannot express.
- Class names use a short prefix (`sched-`) to stay predictable.
- All time math is hand-written; no date libraries.
- Validate on submit, show inline field errors.
- Delete uses `window.confirm` (simple, honest, no custom modal).
- Accessibility per `design.md`: visible labels, focus rings, 40px tap targets, text-based warning labels.

## File and Folder Expectations

```
campus-event-guide/
  index.html
  package.json
  vite.config.js
  .gitignore
  src/
    main.jsx
    App.jsx
    styles.css
    components/
      ScheduleForm.jsx
      TodayView.jsx
      ScheduleList.jsx
      ScheduleItem.jsx
      GapWarnings.jsx
      EmptyState.jsx
    lib/
      storage.js
      schedule.js
      time.js
```

Planning files (`project-brief.md`, `architecture.md`, `design.md`, `build-blueprint.md`, `build-status.md`, `work-cards/`, `prompts/`, `templates/`) stay at the root and are not imported by the app.

Do not create: `.env`, server folders, API clients, tests directories beyond the verification steps, or additional pages.

## Work Card Plan

One work card, one small verifiable step:

1. **01 Scaffold + base styles** — Vite + React project in this folder, `index.html`, `main.jsx`, empty `App.jsx`, `styles.css` with design tokens (colors, spacing, typography).
2. **02 Data helpers** — `lib/time.js`, `lib/schedule.js`, `lib/storage.js` with CRUD, sorting, today filter, gap detection.
3. **03 Add form** — `ScheduleForm` with fields, validation, inline errors; wired to temporary state in `App`.
4. **04 Persistence** — load from `localStorage` on mount, save on change, guard invalid data; prove refresh persistence.
5. **05 Item list + done + delete** — `ScheduleList`, `ScheduleItem`, done toggle, delete with confirm.
6. **06 Today view + tabs + empty states** — `TodayView`, Today/All tabs, `EmptyState`, footer proof line.
7. **07 Gap warnings** — `GapWarnings` with overlap and tight-gap messages.
8. **08 Edit flow + polish** — reuse form for editing, mobile check at 375px, accessibility pass, final design verification.

## Review Mirror

Checklist applied at the end of every card:

- Does it do only what the card says?
- Is the happy path usable without reading code?
- Does it work at 375px width with no horizontal scroll?
- Are labels, focus rings, and tap targets intact?
- Any invented data, fake claims, or decorative AI slop?
- Does anything break refresh persistence?
- Is `build-status.md` updated?

## Proof Ladder

1. Local: `npm run dev`, add a real item, refresh, item remains.
2. Local: overlapping items show a warning; adding 30 minutes of gap clears it; `localStorage` key visible in devtools.
3. Local: 375px devtools view, no horizontal scroll, add form reachable first.
4. Repository: GitHub repo with this planning folder committed.
5. Public: Vercel deploy of the static build, opened once on a phone.

## 60-Second Explanation Template

"I built a small personal schedule assistant. It runs entirely in the browser. You add a schedule item with a title, date, start and end time, and optional notes. It saves to your browser's local storage, so when you refresh, everything is still there. The Today tab shows only today's items in order, and if two items overlap, or leave less than 15 minutes between them, it shows a plain text warning instead of a fake AI answer. No accounts, no server, no notifications — it's honest about what it does."

## Guardrails for the Coding Agent

- Read `build-status.md`, `build-blueprint.md`, and the current work card before editing anything.
- Implement only the current work card. Do not jump ahead.
- Stop after the card's verification steps and report.
- Update `build-status.md` after each work card.
- Do not add backend, auth, database, or API unless this blueprint explicitly allows it — it does not.
- Do not add secrets or keys to code; there are none in this project.
- Do not invent claims, testimonials, logos, or real numbers.
- Apply browser-local tool guardrails: one data type, keep gaps/empty-state/mobile checks intact.
- If a legacy file uses `Build Mode`, treat it as `Build Shape` without stopping.
- Plain CSS and React only; no new dependencies without trainer approval.
