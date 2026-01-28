# AGENTS.md

This file describes how to build, lint, test, and follow code style
for this repository. Follow it when making changes.

## Quick context

- Framework: Next.js (App Router)
- Language: TypeScript (strict)
- UI: shadcn/ui components, Tailwind CSS
- Data validation: arktype
- Lint/format: Biome
- Git hooks: Lefthook (pre-commit runs formatting)

## Commands

Install
- `pnpm install`

Dev server
- `pnpm dev`

Build
- `pnpm build`

Start production server
- `pnpm start`

Lint
- `pnpm lint` (runs `biome check`)

Format
- `pnpm format` (runs `biome format --write`)

Tests
- No test runner is configured (no `test` script in `package.json`).
- There is no single-test command at the moment.
- If tests are added later, document the single-test command here.

## Git hooks

- Lefthook runs `pnpm format` on pre-commit.
- Formatting fixes are staged automatically (`stage_fixed: true`).

## Project structure

- `app/` holds Next.js routes (App Router).
- `components/` holds shared UI components.
- `lib/` holds data utilities and domain types.
- Path alias `@/*` maps to the repo root (see `tsconfig.json`).
- Route-specific components live under `app/<route>/components/`.
- Reusable primitives live in `components/ui` (shadcn/ui).

## Dependency and tooling notes

- Package manager: `pnpm` (scripts assume it).
- React 19 and Next.js 16 are used; use App Router patterns.
- Tailwind CSS v4 is configured with `@tailwindcss/postcss`.
- Lefthook installs git hooks; allow postinstall scripts if prompted.

## Code style guidelines

### Formatting

- Biome is the source of truth for formatting.
- Indentation is 2 spaces.
- Do not fight the formatter; run `pnpm format` if in doubt.

### Imports

- Let Biome organize imports (auto-organize is enabled).
- Use `import type` for type-only imports.
- Prefer absolute imports via `@/` over deep relative paths.

### TypeScript

- `strict: true` is enabled; keep types accurate.
- Use explicit types when inference is unclear or when exporting.
- Prefer `type` over `interface` unless extension/merging is needed.
- Keep React props typed and narrow when possible.

### Naming and files

- Components should use kebab-case filenames (see README).
- React components use PascalCase function names.
- Variables and functions use camelCase.
- Constants use camelCase unless truly constant and shared.

### React and Next.js

- Use App Router conventions (`app/<route>/page.tsx`).
- Prefer Server Components by default; add `"use client"` only when needed.
- Use `app/<route>/loading.tsx` for loading boundaries.
- Use `app/<route>/error.tsx` for error boundaries.
- Use `fetch` in Server Components for data loading.
- Client Components should only contain browser-only logic (hooks, event
  handlers, DOM APIs).
- Keep data fetching in server components when possible.

### Data validation

- Use arktype validators in `lib/` for runtime validation.
- If validation fails, throw to trigger route error boundaries.
- Prefer deterministic error messages for boundaries.
- Export inferred types via `typeof Validator.infer` alongside schemas.

### Error handling

- Surface user-facing errors via Next.js `error.tsx` boundaries.
- Log errors in client boundaries using `useEffect`.
- Avoid swallowing errors in server components; throw instead.

### Styling

- Tailwind CSS is used for styling.
- Keep class strings readable and consistent.
- Use existing UI primitives from `components/ui` where possible.
- Avoid inline styles unless necessary.
- Use `components/ui` patterns for buttons, cards, dialogs, tables.
- Keep layout scaffolding consistent with the page shell patterns.

### Components and composition

- Prefer small, focused components.
- Keep presentational components free of side effects.
- Co-locate route-specific components under the route directory.
- Avoid importing client components into server components unless needed.
- If a component needs hooks, mark it as client and keep props serializable.

## Linting rules (Biome)

- `recommended` rules are enabled.
- `noUnknownAtRules` is disabled to allow Tailwind at-rules.
- Next.js and React domains are enabled.

## Notes for agents

- Do not introduce new build tools without updating this file.
- If adding tests, also add a `test` script and document single-test usage.
- If you add new conventions, update this file accordingly.

## Cursor/Copilot rules

- No `.cursor/rules/`, `.cursorrules`, or `.github/copilot-instructions.md`
  were found at the time of writing.
