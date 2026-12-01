# Work Card 03 — Add Item

## Goal

Make the form create real schedule items in app state with validation, and show them in a live list — no saving yet.

## Inputs

- `build-blueprint.md` (Data / State / Storage Rules)
- `architecture.md` (Data/State Model, User Flow)
- `work-cards/02-static-layout.md` (static UI in place)

## Files likely touched

- `src/App.jsx`
- `src/components/ScheduleForm.jsx`
- `src/components/ScheduleList.jsx` (new)
- `src/components/EmptyState.jsx`
- `src/lib/schedule.js` (new)
- `src/lib/time.js` (new)
- `src/styles.css`

## Instructions for the coding agent

1. Create `src/lib/time.js` with pure helpers:
   - `parseTime("HH:MM") -> minutes`,
   - `formatTime(minutes) -> "HH:MM"`,
   - `todayKey() -> "YYYY-MM-DD"` from local date,
   - `formatDateLabel("YYYY-MM-DD") -> "Mon 1 Dec"` style label.
2. Create `src/lib/schedule.js` with pure helpers:
   - `createItem(input) -> ScheduleItem` (generates `id`, `done: false`, trims strings),
   - `addItem(items, item) -> ScheduleItem[]`,
   - `validateItem(input) -> { fieldErrors }` where fields are title/date/start/end and the rule is: required, `end` later than `start`,
   - `sortByTime(items)`,
   - `itemsForDate(items, dateKey)`,
   - `groupByDate(items) -> [{ date, items }]` sorted ascending by date.
3. `App.jsx` holds `items` state (starts empty). The sample preview and empty-state preview from card 02 are removed now that real data lands.
4. `ScheduleForm` submits a new item via `onSubmit`, clears itself on success, and shows inline errors under the specific field. No alert dialogs.
5. Create `ScheduleList` to render items grouped by date using `groupByDate`, each group with a date label.
6. Show `EmptyState` ("No items yet" + one "Add your first item" button that focuses the Title input) when `items` is empty.
7. Header chip count shows the number of today's items, updating live.
8. Refreshing the page is expected to lose items at this stage — say nothing false in the UI; the footer line "Saved in this browser only." is still correct since saving arrives in card 05.

## What not to do

- Do not add edit, delete, or done behaviour yet.
- Do not touch `localStorage`.
- Do not create the Today-only view yet (card 06).
- Do not add a date or time library.
- Do not allow end time equal to or before start time.

## Done when

- Adding a valid item makes it appear in the list immediately, in the right date group, sorted by time.
- Invalid input produces an inline error under the field and does not create an item.
- Empty state shows when there are no items and its button focuses the Title field.
- Header count updates.

## Verification steps

1. Add a real item with today's date.
2. Try submitting with an empty title — error appears under Title.
3. Try an end time earlier than start — error appears under End.
4. Add a second item on another date — both appear under separate date labels, sorted.
5. Clear all by refreshing; empty state returns (expected until card 05).
6. Design check: item card/list, input, update/delete controls, empty state, and mobile stacking follow `design.md`.

## Localhost test before continuing

After this card, the learner should test:

- Adding a real item with title, date, start, and end shows it in the list immediately.
- Submitting with an empty title or a backwards time range shows an inline error instead of adding.
- Deleting all items (by refreshing) shows the "Add your first item" empty state.
- At 375px width the new item card wraps cleanly.

If all tests pass, reply `continue`.
If anything fails, reply `fix` and paste the error or describe what you see.

## Stop condition

If validation cannot be expressed inline without a custom modal library, stop and ask; do not add a dependency.

## Status
Implemented — awaiting learner check. `src/lib/time.js`, `src/lib/schedule.js`, `ScheduleList` added; form creates real items with inline validation; sample and empty-state previews removed. Build passes (37 modules, 16/16 logic checks pass).
