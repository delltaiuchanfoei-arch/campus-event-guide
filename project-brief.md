# Project Brief

## Project Identity

- Working name: Personal Schedule Assistant (folder: `campus-event-guide`)
- Owner: single learner, personal use only

## One-Sentence Concept

A single-page, browser-local schedule assistant where one person adds, edits, and deletes their own schedule items, sees today's items, and gets simple time-gap warnings — all saved in the browser without any backend or live AI.

## Target User

The learner themself (one person, personal schedule).

## User Goal

Open the page, quickly add or change a schedule item, see what is on today, and notice when two items clash or are too close together to realistically finish one before the next.

## Build Shape

Browser-local tool.

## Shape Confirmation

Confirmed by learner. Clue: the main value is adding and changing one data type (schedule items) and keeping it after refresh in the same browser.

## Version-One Success

- Can add a schedule item (title, date, start time, end time, optional location/notes).
- Can edit and delete an existing item.
- Can mark an item complete.
- Items survive a page refresh via `localStorage`.
- A "Today" view lists only today's items, in time order.
- Simple gap check: flags overlapping items and items with less than a chosen gap between them.
- Works on mobile width and shows an empty state when there are no items.

## Now / Later / Never

### Now

- One data type: schedule items.
- Add, edit, delete, mark complete.
- Persist to `localStorage`.
- Today view.
- Simple time-gap / overlap warning (rule-based, not AI).
- Empty state and mobile layout.

### Later

- Optional "This week" view.
- Adjustable minimum gap setting.
- Sort/filter by keyword.

### Never

- No accounts, login, or passwords.
- No real AI assistant, chatbot, or LLM API.
- No push notifications or emails.
- No server, backend, database, or cloud sync.
- No live API keys or external calendar sync.
- No payments.

## Assumptions

- "AI assistant" is expressed as rule-based helpers (gap warnings, today view), not a live model call.
- "Notify" is in-page visual warnings only, not system push notifications.
- Times are entered by the user; no timezone handling beyond local time.
- Single user, single browser, single device.

## Proof Target

A working local page where a real item is added, refreshed and still present, and wrongly-spaced items visibly get a warning. Later shipped to GitHub + Vercel as a static page.

## Trainer / Learner Notes

- Learner accepted the browser-only reduction for an "AI assistant with notifications".
- Version-one scope chosen by learner: add + save + today view.
