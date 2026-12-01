# Work Card 01 — Project Skeleton

## Goal

Scaffold the Vite + React app inside this folder, add the base design tokens, and prove `npm run dev` starts and the app shell loads.

## Inputs

- `build-blueprint.md` (Stack, File and Folder Expectations, Implementation Rules)
- `design.md` (Color/Contrast, Typography, Component Style)
- `architecture.md` (Stack Decision, Structure Overview)

## Files likely touched

- `package.json`
- `vite.config.js`
- `.gitignore`
- `index.html`
- `src/main.jsx`
- `src/App.jsx`
- `src/styles.css`

Do not touch existing planning files except `build-status.md`.

## Instructions for the coding agent

1. Create a minimal Vite + React (JavaScript, not TypeScript) project in the current folder **without overwriting the planning files**. If the folder already contains files, scaffold manually rather than running a template that clears the directory.
2. `package.json` scripts: `dev`, `build`, `preview`. Dependencies: `react`, `react-dom`. Dev dependencies: `vite`, `@vitejs/plugin-react`.
3. `index.html` at root with `<div id="root">`, a Google Fonts `<link>` for Inter and DM Sans, and `<title>Schedule</title>`. Fonts must not block rendering; include a system sans-serif fallback in CSS.
4. `src/main.jsx` mounts `<App />` into `#root`.
5. `src/styles.css` defines design tokens as CSS custom properties on `:root`:
   - colors: canvas `#F3F4F6`, surface `#FFFFFF`, text `#111827`, text-secondary `#4B5563`, muted `#6B7280`, border `#E5E7EB`, primary `#6366F1`, primary-hover `#4F46E5`, teal `#14B8A6`, amber `#F59E0B`, red `#EF4444`;
   - spacing base 4px scale (4/8/12/16/24/32);
   - radii: 8px inputs, 10px buttons, 12px cards;
   - font families: `--font-heading: Inter, system-ui, sans-serif`, `--font-body: "DM Sans", system-ui, sans-serif`.
   - Reset basics: `box-sizing: border-box`, body background `#F3F4F6`, no default margins, base body font 14px DM Sans.
6. `src/App.jsx` renders only the sticky compact header: title "Schedule", today's date in caption size, and a count chip placeholder showing "0 today". No other UI yet.
7. `.gitignore` includes `node_modules`, `dist`, `.env*` and OS junk.
8. Run `npm install` then `npm run dev` to confirm it starts. This card is the only card allowed to install packages.

Keep the app name "Schedule". Do not invent branding, logos, or taglines.

## What not to do

- Do not add the form, list, storage, or warnings yet.
- Do not add any dependency beyond Vite, React, and their required build packages.
- Do not add Tailwind, a UI kit, a router, or a state library.
- Do not initialize Git.
- Do not deploy.
- Do not delete or rename the planning files, `prompts/`, or `templates/`.

## Done when

- `npm run dev` starts a server and the browser shows the header with "Schedule", today's date, and the "0 today" chip.
- `src/styles.css` contains the design token variables.
- `npm install` completed and `node_modules/` is gitignored.
- No console errors on load.

## Verification steps

1. `npm run dev` prints a local URL.
2. Open the URL; header renders with the correct fonts (or the system fallback).
3. Devtools console is clean.
4. `npm run build` succeeds.
5. Design check: header height under ~64px, canvas `#F3F4F6`, white surfaces, Inter/DM Sans applied, caption text no smaller than 12px — follows `design.md`.

## Localhost test before continuing

After this card, the learner should test:

- `npm run dev` starts and prints a localhost URL.
- The page shows the "Schedule" header, today's date, and a "0 today" chip.
- The browser console shows no errors.
- Resizing the window does not break the header layout.

If all tests pass, reply `continue`.
If anything fails, reply `fix` and paste the error or describe what you see.

## Stop condition

If the install or dev server cannot start within ten minutes, stop and report the exact error instead of improvising a different stack.

## Status
Implemented — awaiting learner check. `npm install` (63 packages), `npm run build` and `npm run dev` (http://localhost:5173) verified; header with "Schedule", today's date, and "0 today" chip serves correctly.
