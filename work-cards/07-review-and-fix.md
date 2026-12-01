# Work Card 07 — Review and Fix

## Goal

Run the Review Mirror against the whole app and make the single smallest useful fix.

## Inputs

- `build-blueprint.md` (Review Mirror, Design Direction Summary)
- `design.md` (Design Verification Checklist, Accessibility Basics, Anti-Slop Rules)
- `prompts/07-review-mirror.md`
- All previous work cards

## Files likely touched

- Whatever the one smallest fix requires (ideally one file)
- `build-status.md`

## Instructions for the coding agent

1. Walk the Design Verification Checklist in `design.md` against the running app and record each item as pass or fail with one line of evidence.
2. Check the Review Mirror in `build-blueprint.md`: card scope, happy path, 375px width, labels/focus/tap targets, invented data, refresh persistence, `build-status.md` freshness.
3. Check anti-slop: no fake logos, testimonials, stats, charts, "AI-powered" badges, gradients, or lorem ipsum.
4. Identify the **single smallest useful fix** — the one defect that most reduces risk for a real user. Fix only that.
5. Update `build-status.md` with the review result and what was fixed.

Do not start a cleanup spree.

## What not to do

- Do not redesign the page.
- Do not add features from the Later list.
- Do not refactor working code for taste alone.
- Do not touch dependencies.

## Done when

- Every checklist item is recorded as pass or fail with evidence.
- Exactly one fix is applied (or none, if nothing failed — then record why).
- `build-status.md` reflects the review result.

## Verification steps

1. Run the checklist item by item against the live app.
2. Re-test the area that was fixed.
3. Re-test refresh persistence after the fix.
4. Re-test 375px layout after the fix.
5. Design check: item card/list, input, update/delete controls, empty state, and mobile stacking follow `design.md`.

## Localhost test before continuing

After this card, the learner should test:

- The app still adds, edits, deletes, and persists after the fix.
- The Today tab and the gap warnings still behave as before.
- The page is still readable at 375px with no horizontal scroll.

If all tests pass, reply `continue`.
If anything fails, reply `fix` and paste the error or describe what you see.

## Stop condition

If the checklist reveals more than one blocking defect, stop and ask the learner which single fix to make first.

## Status
Done — result PASS. Checklists walked; one fix applied: item row controls (Done checkbox, Edit, Delete) raised from 32px to 40px minimum tap height. Build re-verified after the fix.
