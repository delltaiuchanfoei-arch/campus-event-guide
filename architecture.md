# Architecture

## Build Shape

Browser-local tool. Single user, single browser, one data type (schedule items). No backend, no auth, no database, no live API.

## Stack Decision

- Vite (build tool + dev server)
- React (UI)
- Plain CSS (one global stylesheet plus component-scoped class names; no Tailwind, no CSS-in-JS libraries)
- `localStorage` for persistence
- JavaScript (not TypeScript) to keep the beginner path short

## Structure Overview

```
campus-event-guide/
  index.html
  package.json
  vite.config.js
  src/
    main.jsx
    App.jsx
    styles.css
    components/
      ScheduleForm.jsx
      ScheduleList.jsx
      ScheduleItem.jsx
      TodayView.jsx
      GapWarnings.jsx
      EmptyState.jsx
    lib/
      storage.js
      schedule.js
      time.js
```

- `App.jsx` owns all state and passes handlers down.
- `lib/storage.js` is the only place that touches `localStorage`.
- `lib/schedule.js` holds pure helpers: add/update/delete/complete, sorting, today filter, gap detection.
- `lib/time.js` holds pure time math: parse "HH:MM", duration, gap between items.

## Component Map

| Component | Responsibility | Props (in) | Emits (out) |
| --- | --- | --- | --- |
| `App` | Holds `items` state, loads/saves storage, orchestrates | none | none |
| `ScheduleForm` | Add + edit form for one item | `initialValue`, `onSubmit`, `onCancel` | `onSubmit(item)`, `onCancel()` |
| `TodayView` | Shows today's items only, sorted by start | `items` | `onEdit`, `onDelete`, `onToggleDone` |
| `ScheduleList` | Shows all items grouped by date | `items` | `onEdit`, `onDelete`, `onToggleDone` |
| `ScheduleItem` | One row: title, times, notes, done toggle, edit/delete | `item` | `onEdit`, `onDelete`, `onToggleDone` |
| `GapWarnings` | Lists overlap / short-gap warnings for today | `items` | none |
| `EmptyState` | Friendly message when no items exist | `scope` ("today" or "all") | none |

## Data / State Model

One data type: `ScheduleItem`.

```js
{
  id: string,        // crypto.randomUUID() or Date.now() fallback
  title: string,     // required, trimmed, max 80 chars
  date: string,      // "YYYY-MM-DD", required
  start: string,     // "HH:MM", required
  end: string,       // "HH:MM", required, must be after start
  notes: string,     // optional, max 200 chars
  done: boolean      // default false
}
```

App state shape:

```js
{
  items: ScheduleItem[],
  editingId: string | null,  // which item the form is editing
  view: "today" | "all"      // simple tab switch, not a second data type
}
```

Derived (never stored):

- `todayItems` = items where `date === todayKey()`, sorted by `start`.
- `warnings` = gap detection over `todayItems`.
- `allGrouped` = items grouped by `date`, each group sorted by `start`.

## Storage Logic

- Key name: `campus-event-guide:items`
- Read: on first mount, JSON-parse the key; on parse error or wrong shape, fall back to `[]` and log one console warning.
- Write: a single effect that writes `items` on every change (debounced is unnecessary at this scale).
- Schema guard: each stored object must have `id`, `title`, `date`, `start`, `end`; otherwise the item is dropped.
- Not stored: `editingId` or `view` — those reset on refresh.
- No migration layer; if the schema changes later, use a new key suffix.

## User Flow

1. Open page → items load from `localStorage`.
2. Empty library → `EmptyState` with a prompt to add the first item.
3. Add flow: fill form → submit → item appears in "Today" (if today) and "All" → storage saves.
4. Edit flow: click Edit → form fills with existing values → submit → item updated in place.
5. Done flow: click the checkbox → `done` toggles → row shows a done style.
6. Delete flow: click Delete → confirmation (inline confirm or `window.confirm`) → item removed → storage saves.
7. Warnings: if today's items overlap or have less than the minimum gap, `GapWarnings` lists each pair.
8. Refresh → everything persists; the last view resets to Today.

## File Expectations

- Written during Build only, one Work Card at a time.
- `index.html` at project root with `<div id="root">`.
- `src/main.jsx` mounts React.
- `styles.css` single file, no per-component stylesheets.
- No `.env` files, no API clients, no server files.

## Constraints

- Max 5 fields per item.
- One data type only.
- Times are local wall-clock strings; no timezone or date library.
- Minimum gap default: 15 minutes between end of one item and start of the next.
- Warnings are rule-based comparisons, not AI output.
- No new runtime dependencies beyond React + Vite; the gap logic and date helpers are hand-written.
- Mobile-first: single column, form stacks, list rows wrap.

## Technical Non-Goals

- No AI model, chatbot, or completion API.
- No push notifications, service worker, or email.
- No login, accounts, or multi-user sync.
- No backend, database, or cloud storage.
- No calendar import/export or external sync.
- No recurring items, reminders, or alarm sounds.
- No multiple data tables (no separate notes/contacts/tags tables).

## Verification Notes

- `npm run dev` starts the site in the project folder.
- Add one real item, refresh, confirm it remains.
- Add two overlapping items, confirm a warning appears.
- Add two items 10 minutes apart, confirm a warning appears; change to 30 minutes, confirm it clears.
- Delete the last item, confirm the empty state returns.
- Test at 375px width in devtools; confirm no horizontal scroll.
- Confirm `localStorage` key `campus-event-guide:items` exists in devtools → Application → Local Storage.
