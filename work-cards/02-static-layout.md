# Work Card 02 — Static Layout

## Goal

Build the static screen structure from `design.md` with real placeholder content and no working behaviour yet: add form shell, warnings strip area, Today/All tabs, item card samples, empty-state card, and footer proof line.

## Inputs

- `build-blueprint.md` (Design Direction Summary, File and Folder Expectations)
- `design.md` (Layout Rules, Component Style, Mobile Rules)
- `work-cards/01-project-skeleton.md` (installed app)

## Files likely touched

- `src/App.jsx`
- `src/components/ScheduleForm.jsx`
- `src/components/ScheduleItem.jsx`
- `src/components/EmptyState.jsx`
- `src/styles.css`

## Instructions for the coding agent

1. `ScheduleForm` renders a card with labelled inputs in this order: Title, Date (`type="date"`), Start (`type="time"`), End (`type="time"`), Notes (`textarea`). Labels are always visible above inputs. Primary button reads "Add item".
2. Start/End sit side by side above 480px and stack below it.
3. Build a warnings strip container directly under the form that renders nothing visible when empty (no placeholder card).
4. Build the "Today" / "All" pill tabs. Today is styled as active. Tabs are not functional yet — clicking may do nothing.
5. `ScheduleItem` renders one card with title, time range, notes, a done chip, and Edit/Delete text buttons.
6. Render **exactly one static sample item inside a clearly marked sample block**, wrapped in a container with the label "Sample preview — not saved". Use neutral content (e.g. "Study session, 10:00–11:30"). This is the only invented content allowed, and it must be labelled sample.
7. `EmptyState` exists but is shown only below the sample block as a second, labelled preview ("Empty state preview"). Keep it clearly separated so the learner can see both.
8. Add the footer line: "Saved in this browser only."
9. Style everything to `design.md`: white cards on `#F3F4F6`, 12px radii, 1px `#E5E7EB` borders, subtle shadow, indigo primary button, 40px controls, single column under 640px.

No state, no handlers, no storage.

## What not to do

- Do not wire any behaviour (no add, edit, delete, done, tabs).
- Do not use `localStorage` yet.
- Do not add more than one sample item.
- Do not present the sample as real user data — the label is required.
- Do not add gradients, illustrations, icons that are not inline SVG, or extra pages.

## Done when

- The page shows, in order: header → Add item form → (empty warnings area) → Today/All tabs → one labelled sample item card → labelled empty-state preview → footer proof line.
- Layout is readable at 375px with no horizontal scroll.
- Focus rings are visible on inputs and buttons.

## Verification steps

1. `npm run dev` and open the page.
2. Confirm the required order of sections.
3. Tab through the inputs; each has a visible focus ring.
4. Narrow to 375px; confirm Start/End stack and nothing clips.
5. Design check: item card/list, input, update/delete controls, empty state, and mobile stacking follow `design.md`.

## Localhost test before continuing

After this card, the learner should test:

- The page shows the Add item form with Title, Date, Start, End, and Notes.
- The sample item card appears with a visible "Sample preview — not saved" label.
- The Today/All tabs and the footer line "Saved in this browser only." are visible.
- At 375px width, Start and End stack and nothing is cut off.

If all tests pass, reply `continue`.
If anything fails, reply `fix` and paste the error or describe what you see.

## Stop condition

If the layout cannot be made readable at 375px without changing the design order, stop and ask before restructuring.

## Status
Implemented — awaiting learner check. Static layout in place: form, empty warnings area, Today/All tabs, one labelled sample item, labelled empty-state preview, footer proof line. `npm run build` passes (34 modules); dev server serves all modules with HTTP 200.
