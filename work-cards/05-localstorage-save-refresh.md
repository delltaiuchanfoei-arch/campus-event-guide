# Work Card 05 — localStorage Save and Refresh

## Goal

Persist items to `localStorage` so they survive a browser refresh, using the storage rules in the blueprint.

## Inputs

- `build-blueprint.md` (Data / State / Storage Rules, Proof Ladder)
- `architecture.md` (Storage Logic)
- `work-cards/04-update-delete-item.md` (full CRUD working in memory)

## Files likely touched

- `src/lib/storage.js` (new)
- `src/App.jsx`
- `src/styles.css` (only if the footer proof line needs a small style tweak)

## Instructions for the coding agent

1. Create `src/lib/storage.js` as the **only** module that touches `localStorage`:
   - `STORAGE_KEY = "campus-event-guide:items"`,
   - `loadItems()` — parse JSON, return `[]` on missing key, parse error, or non-array; drop entries missing `id`, `title`, `date`, `start`, or `end`; coerce `done` to boolean; log at most one `console.warn` on bad data,
   - `saveItems(items)` — write JSON; catch and log quota/serialization errors without crashing the UI.
2. `App.jsx` initializes `items` from `loadItems()` using a lazy state initializer.
3. A `useEffect` saves `items` whenever it changes. Never save on first empty mount in a way that wipes stored data before it loads.
4. Do not persist `editingId` or `view`.
5. Footer proof line stays: "Saved in this browser only."

## What not to do

- Do not call `localStorage` anywhere outside `src/lib/storage.js`.
- Do not add sync, cookies, IndexedDB, or a backend.
- Do not add a "clear all" button.
- Do not change the schema or add fields.

## Done when

- Adding an item, refreshing the page, and reopening shows the item still present.
- Editing, done-toggle, and delete all persist across refresh.
- Corrupting the stored value by hand in devtools results in an empty list, not a crash.

## Verification steps

1. Add an item; refresh; item is still there.
2. Toggle done and edit the item; refresh; changes persist.
3. Delete the item; refresh; it stays deleted.
4. In devtools → Application → Local Storage, key `campus-event-guide:items` exists and holds valid JSON.
5. Set the key to garbage text, refresh; the page loads with an empty list and logs a single warning.
6. Design check: item card/list, input, update/delete controls, empty state, and mobile stacking follow `design.md`.

## Localhost test before continuing

After this card, the learner should test:

- Add an item, refresh the browser, and confirm it is still there.
- Edit the item and refresh; the edit persists.
- Mark it done, refresh; the done state persists.
- Delete it, refresh; it does not come back.

If all tests pass, reply `continue`.
If anything fails, reply `fix` and paste the error or describe what you see.

## Stop condition

If persistence only works after an extra step the learner would not know to do, stop and report.

## Status
Implemented — awaiting learner check. `src/lib/storage.js` is the only module touching `localStorage` (key `campus-event-guide:items`); `App` loads lazily and saves via effect. Build passes; 11/11 guard checks pass.
