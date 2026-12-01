# Work Card 06 — Today View, Tabs, and Warnings

## Goal

Add the Today/All tabs, the today-only view, and the rule-based gap warnings — the "insight" part of the tool.

## Inputs

- `build-blueprint.md` (Data / State / Storage Rules → Gap rules, Design Direction Summary)
- `architecture.md` (Component Map, User Flow step 7)
- `design.md` (Layout Rules sections 3, 4, 5)
- `work-cards/05-localstorage-save-refresh.md` (persistence working)

## Files likely touched

- `src/App.jsx`
- `src/components/TodayView.jsx` (new)
- `src/components/GapWarnings.jsx` (new)
- `src/components/EmptyState.jsx`
- `src/lib/schedule.js`
- `src/styles.css`

## Instructions for the coding agent

1. Add to `src/lib/schedule.js`:
   - `findWarnings(items, minGapMinutes = 15)` returning `[{ kind: "overlap" | "tight", first, second, gapMinutes }]` where `gapMinutes` is negative for overlaps.
   - Sort input by start before comparing adjacent pairs only.
2. `App.jsx` gains `view` state (`"today"` default, not persisted). Tabs switch between `"today"` and `"all"`; the active tab is visually distinct.
3. `TodayView` renders only `itemsForDate(items, todayKey())`, sorted by start. When empty but other items exist, show a short line plus a "View all" ghost button that switches to the All tab.
4. `GapWarnings` renders each warning as a card with a 3px left accent: amber for `tight`, red for `overlap`. Every message names both items and includes concrete time detail, e.g. `"Study session ends 09:50, Gym starts 10:00 — 10 min gap"` and `"Study session (09:00–10:00) overlaps Gym (09:30–10:30)"`. Include a text label chip ("Tight gap" / "Overlaps"), never colour alone.
5. Warnings are computed only from today's items and rendered above the list. When there are no warnings, render nothing — no empty placeholder.
6. Done items still count in gap checks.
7. Update `EmptyState` to handle both cases: no items at all, and today empty.

## What not to do

- Do not add an adjustable gap setting (that is Later).
- Do not add charts, sparklines, scores, or "AI" wording. This is plain time math and must read that way.
- Do not persist `view`.
- Do not use `alert`/`confirm` for warnings; they are inline cards.
- Do not compute warnings across different dates.

## Done when

- Today shows only today's items; All shows everything grouped by date.
- Two overlapping items today show a red "Overlaps" card naming both.
- Two items 10 minutes apart show an amber "Tight gap" card; 30 minutes apart shows nothing.
- Warning cards are visible on mobile and include text labels.

## Verification steps

1. Add two items today that overlap; confirm the overlap card and its wording.
2. Change one to start 10 minutes after the other ends; confirm "Tight gap" with the exact minutes.
3. Change it to 30 minutes; confirm the warning disappears.
4. Switch tabs; confirm Today filters correctly and All shows all dates.
5. Delete all today's items while other items exist; confirm the today-empty state and "View all".
6. Design check: item card/list, input, update/delete controls, empty state, and mobile stacking follow `design.md`.

## Localhost test before continuing

After this card, the learner should test:

- Today tab shows only today's items; All tab shows every date.
- Two overlapping items today produce a red "Overlaps" warning that names both items.
- Items 10 minutes apart produce an amber "Tight gap" warning, and 30 minutes apart produce none.
- Warnings and tabs are readable at 375px with no colour-only meaning.

If all tests pass, reply `continue`.
If anything fails, reply `fix` and paste the error or describe what you see.

## Stop condition

If warning logic marks non-adjacent items or items on different dates, stop and fix the comparison before showing any UI.

## Status
Implemented — awaiting learner check. `findWarnings` added; `TodayView` and `GapWarnings` created; tabs now switch views; warnings render above the list from today's items only. Build passes; 13/13 gap checks pass.
