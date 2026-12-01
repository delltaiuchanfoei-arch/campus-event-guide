# Work Card 04 — Update and Delete Item

## Goal

Add edit, done toggle, and delete so a real item can be changed and removed.

## Inputs

- `build-blueprint.md` (Data / State / Storage Rules)
- `architecture.md` (Component Map, User Flow)
- `work-cards/03-add-item.md` (add flow working)

## Files likely touched

- `src/App.jsx`
- `src/components/ScheduleForm.jsx`
- `src/components/ScheduleItem.jsx`
- `src/components/ScheduleList.jsx`
- `src/lib/schedule.js`
- `src/styles.css`

## Instructions for the coding agent

1. Add to `src/lib/schedule.js`:
   - `updateItem(items, id, changes)`,
   - `deleteItem(items, id)`,
   - `toggleDone(items, id)`.
2. `App.jsx` gains `editingId` state (not persisted).
3. `ScheduleItem` emits `onEdit`, `onDelete`, `onToggleDone`.
4. Edit: clicking Edit puts the form into edit mode, prefilled with the item's values, primary button reads "Save changes", and a ghost "Cancel" restores add mode. Saving updates the item in place, keeping its `id` and `date` group position.
5. Done: a checkbox or button labelled so screen readers hear "Mark <title> as done". The card visibly changes (strikethrough title, muted text, "Done" teal chip).
6. Delete: `window.confirm("Delete \"<title>\"?")`. On confirm, remove the item. If the deleted item was being edited, exit edit mode.
7. Only one item can be edited at a time.

No saving to `localStorage` in this card.

## What not to do

- Do not add `localStorage` yet.
- Do not add Today/All tabs or warnings yet.
- Do not make Delete louder than the item content; keep it a small text button.
- Do not use a custom modal or a dependency.
- Do not auto-mark items done based on time.

## Done when

- Editing an item updates its title, times, date, and notes, and the list re-sorts correctly.
- Done toggle works both ways and is visually obvious.
- Delete removes the item after confirmation, and cancelling the confirm keeps it.
- Editing an item and pressing Cancel leaves the item unchanged.

## Verification steps

1. Edit an existing item's title and end time; confirm the card updates and stays in order.
2. Toggle done on, confirm the card looks done; toggle off, confirm it reverts.
3. Delete an item; confirm it disappears. Repeat and press Cancel; confirm it stays.
4. Focus each control with the keyboard; focus rings are visible and the done control has an accessible name.
5. Design check: item card/list, input, update/delete controls, empty state, and mobile stacking follow `design.md`.

## Localhost test before continuing

After this card, the learner should test:

- Clicking Edit prefills the form and "Save changes" updates the item.
- The done control visibly marks the item done and can be undone.
- Delete asks for confirmation and removes the item only when confirmed.
- Cancel during an edit leaves the item exactly as it was.

If all tests pass, reply `continue`.
If anything fails, reply `fix` and paste the error or describe what you see.

## Stop condition

If editing breaks the list sort or duplicates items, stop and report instead of patching around it.

## Status
Implemented — awaiting learner check. `updateItem`, `deleteItem`, `toggleDone` added; item cards now have done checkbox, Edit, Delete (with `window.confirm`); form gains edit mode with "Save changes" and "Cancel". Build passes; 13/13 logic checks pass.
