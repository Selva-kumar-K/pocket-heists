# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev       # Start development server (http://localhost:3000)
npm run build     # Production build
npm run lint      # ESLint (eslint.config.mjs, Next.js config)
npm test          # Run all Vitest tests (watch mode)
npx vitest run    # Run tests once (CI-style)
npx vitest run tests/components/Navbar.test.tsx  # Run a single test file
```

## Architecture

### Route Groups
The app uses two Next.js route groups with separate layouts:

- `app/(public)/` — Unauthenticated pages (home, login, signup, preview). Layout wraps children in `<main className="public">`.
- `app/(dashboard)/` — Authenticated pages under `/heists`. Layout wraps children with `<Navbar />` then `<main>`.

### Styling System
- **Tailwind CSS v4** is configured via `@import "tailwindcss"` in `globals.css` (no `tailwind.config.*` file — v4 uses CSS-first config).
- Custom theme tokens are defined in `globals.css` under `@theme` (colors: `primary`, `secondary`, `dark`, `light`, `lighter`, `success`, `error`, `heading`, `body`).
- Global utility classes defined in `globals.css`: `.page-content`, `.center-content`, `.form-title`, `.public`.
- **CSS Modules** for component-level styles. Modules must use `@reference "../../app/globals.css"` at the top to access theme tokens with `@apply`.

### Path Alias
`@/*` resolves to the project root. Use `@/components/...`, `@/app/...` etc.

### Component Conventions
- Components live in `components/<ComponentName>/` with a barrel `index.ts` export.
- Import components via the barrel: `import Navbar from "@/components/Navbar"`.

### Testing
- Tests live in `tests/` mirroring the source structure (e.g., `tests/components/`).
- Vitest with jsdom + React Testing Library. `@testing-library/jest-dom` matchers are auto-imported via `vitest.setup.ts`.
- Vitest globals (`describe`, `it`, `expect`) are enabled — no need to import them.
- Query by semantic role (`getByRole`) not by class or test ID.
