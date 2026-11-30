# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Context

This is a personal learning sandbox for following the React tutorial at https://handsonreact.com/ (currently the TypeScript labs, `/docs/labs/ts/...`). It is not a production app. The user (francophone) reads `RESUME.md` before each session to recall previous progress; when asked to "update the summary", append a new dated entry at the bottom covering what changed since the previous entry (see the template at the end of that file).

## Layout

- `RESUME.md` — session-by-session progress summary (in French).
- `projectpilot/` — the tutorial app (Vite + React 19 + TypeScript). All current work happens here. The earlier UMD/Babel-standalone experiments at the repo root were removed.

## Commands (run inside `projectpilot/`)

- `npm run dev` — Vite dev server with hot reload.
- `npm run build` — type-check (`tsc -b`) then production build.
- `npm run preview` — serve the production build.
- `npm run lint` — lint with oxlint.
- There is no test setup.

## Architecture

- Entry: `index.html` → `src/main.tsx` (`createRoot` from `react-dom/client`, wrapped in `<StrictMode>`) → `src/App.tsx`.
- ES modules with `import`/`export`; components are `.tsx` files, types/data are `.ts`.
- Styling uses **mini.css**, imported in `src/index.css`; use its classes (e.g. `container`) rather than adding another CSS framework.
- Code is organized by feature folder, following the tutorial labs:
  - `src/greeter/` — `Greeter` component + `GreeterProps` type.
  - `src/projects/` — `Project` model class, `MOCK_PROJECTS` data, `ProjectsPage` component.
- Props are typed with TypeScript types (one props type per component, often in its own file).

## Working conventions

- Follow the tutorial's approach for each step rather than adding tooling, libraries, or patterns on your own.
- Tutorial steps are typically done by editing files in place; avoid deleting commented-out code unless asked.
