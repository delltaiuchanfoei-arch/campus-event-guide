# Work Card 08 — GitHub and Vercel Proof

## Goal

Publish the project: a GitHub repository with the planning files and app, and a working Vercel deploy of the static build.

## Inputs

- `prompts/08-github-vercel-proof.md`
- `build-blueprint.md` (Proof Ladder)
- `build-status.md`
- A verified local build (`npm run build` succeeds)

## Files likely touched

- `.gitignore` (confirm `node_modules` and `dist` ignored)
- `README.md` (new, short and honest)
- `build-status.md`

## Instructions for the coding agent

1. Confirm `npm run build` succeeds and `dist/` is gitignored.
2. Write a short `README.md`: what it is, how to run it locally (`npm install`, `npm run dev`), what it stores (`localStorage` key `campus-event-guide:items`), and what it deliberately does not do (no accounts, no server, no notifications).
3. Initialize Git **only now** (this card), commit with a clear message. Use the configured identity `delltaiuchanfoei-arch <delltaiuchanfoei@gmail.com>`.
4. Create the GitHub repository and push. Use the GitHub username `delltaiuchanfoei-arch`. Ask the learner before creating a public repo.
5. Deploy on Vercel with framework preset Vite: build command `npm run build`, output directory `dist`.
6. Record the repo URL and the live URL in `build-status.md`.
7. If the learner cannot deploy, use the fallback proof in `prompts/08-github-vercel-proof.md` and record which fallback was used.

## What not to do

- Do not commit `node_modules`, `dist`, `.env`, secrets, or tokens.
- Do not add analytics, tracking, or environment variables.
- Do not change app behaviour in this card.
- Do not create the repo or push without the learner's confirmation.

## Done when

- GitHub repo exists with source and planning files.
- Vercel (or fallback) URL opens the working app.
- The live site passes the refresh-persistence test on a phone.
- URLs are recorded in `build-status.md`.

## Verification steps

1. `npm run build` succeeds.
2. Repo page shows `src/`, `package.json`, and the planning markdown files.
3. Live URL loads the Schedule header without errors.
4. On the live site, add an item, refresh, and confirm it remains.
5. Design check: item card/list, input, update/delete controls, empty state, and mobile stacking follow `design.md` on the deployed site.

## Localhost test before continuing

After this card, the learner should test:

- The live URL opens and shows the Schedule app.
- Adding an item on the live site and refreshing keeps it.
- The deployed page is readable on a real phone.
- The GitHub repo shows both the app and the planning files.

If all tests pass, reply `continue`.
If anything fails, reply `fix` and paste the error or describe what you see.

## Stop condition

If the deploy fails due to a build error, fix the build before deploying again. If it fails for account or permission reasons, stop and ask for the fallback proof path.

## Status
Not started
