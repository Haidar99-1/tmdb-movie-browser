# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev        # Start dev server at http://localhost:5173
npm run build      # Type-check (tsc -b) then bundle with Vite
npm run lint       # ESLint across the entire project
npm run preview    # Preview the production build locally
```

There are no tests configured in this project.

## Environment

Requires a `.env` file at the project root:
```
VITE_TMDB_API_KEY=<key>
```
Only variables prefixed with `VITE_` are exposed to client code via `import.meta.env`.

## Architecture

The app is a single-page TMDB movie browser with scroll pagination. There is no router — everything renders from `App.tsx`.

**Data flow:**
`App` → `useMovies` hook → `fetchPopularMovies` (service) → TMDB REST API

- `src/services/tmdb.ts` — all TMDB API calls. `IMAGE_BASE_URL` for poster construction is exported from here. Add new endpoints here.
- `src/hooks/useMovies.ts` — manages `movies[]`, `loading`, `error`, `page`, `hasMore`. Incrementing `page` triggers a new fetch and appends results. Uses a `cancelled` flag for safe StrictMode double-invocation.
- `src/types/movie.ts` — `Movie` and `PopularMoviesResponse` interfaces matching the TMDB API response shape.
- `src/components/MovieCard/` — renders a single movie using shadcn `Card` + `Badge`.

**Scroll pagination** is driven by an `IntersectionObserver` on a 1px sentinel `<div>` at the bottom of `App.tsx`. When the sentinel enters the viewport, `loadMore()` is called, which increments the page state in the hook.

## Styling

- **Tailwind CSS v4** via `@tailwindcss/vite` plugin (no `tailwind.config.*` file — config is handled in `index.css` via `@theme`).
- **shadcn/ui** components live in `src/components/ui/`. Add new ones with `npx shadcn@latest add <component>`.
- **TMDB brand colors** are defined at the bottom of `src/index.css` as CSS custom properties that override shadcn's defaults: `--background: #0d253f`, `--card: #032541`, `--primary: #01b4e4`. All shadcn components inherit these automatically.
- Path alias `@` maps to `src/` (configured in both `vite.config.ts` and `tsconfig.app.json`).

## TypeScript

Strict mode is on with `noUnusedLocals`, `noUnusedParameters`, and `erasableSyntaxOnly`. Use `import type` for type-only imports. No `enum` or `namespace`.
