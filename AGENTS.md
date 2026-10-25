# Krist storefront

## Project goal

Krist is a Persian-first, RTL storefront prototype for an Iranian lifestyle e-commerce concept. It is an active work in progress built with static mock data. It does not process orders, payments, inventory, sessions, or real authentication.

## Current state

- Implemented routes: `/`, `/products/[slug]`, `/checkout`, `/login`, `/register`, `/forgot-password`, and `/enter-otp`.
- Product pages are statically generated from the eight records in `src/data/products.ts`.
- Search, category filtering, cart counts, checkout, reviews, and newsletter interactions are local demos only.
- Authentication forms call optional HTTP endpoints through `src/lib/api/auth.ts`; without `NEXT_PUBLIC_API_BASE_URL`, they report that the service is unavailable.
- Category and shop links point to `/explore`, which is not implemented yet.

The published README and `docs/` directory are the source of truth for setup, architecture, configuration, testing, and limitations.

## Stack

- Next.js 14 App Router, React 18, and strict TypeScript.
- npm with a committed `package-lock.json` (lockfile v3).
- Tailwind CSS with centralized design tokens, plus global CSS and CSS Modules for editorial layouts.
- `@phosphor-icons/react` regular-weight icons exposed through `src/components/icons.tsx`.
- `clsx` and `tailwind-merge` through the shared `cn()` helper.

## Important paths

- `src/app/` contains routes, metadata, and route-level styles.
- `src/components/` contains storefront, product, checkout, authentication, provider, and UI components.
- `src/components/ui/` contains the shared `Button`, `Input`, `Select`, `Textarea`, and `Field` primitives.
- `src/data/` contains typed mock products, product media references, translations, checkout fixtures, and auth artwork.
- `src/lib/` contains formatting, localization, utilities, and the authentication transport boundary.
- `public/images/` contains local hero and category imagery.

## Commands

Run from the repository root:

```bash
npm install
npm run dev
npm run lint
npm run typecheck
npm run build
npm start
```

There is no automated test script or test suite. The verification baseline is lint, typecheck, production build, and a browser or HTTP smoke check.

## Design conventions

- Keep user-facing copy in Persian by default and preserve `lang="fa"` and `dir="rtl"` as the root defaults.
- Keep English LTR support and the persisted theme/locale controls working.
- Use CSS logical properties where practical and keep focus states visible.
- Keep mock data separate from presentation components.
- Use `formatPrice()` for تومان amounts; numeric prices in mock data are تومان values.
- Keep the current Krist wordmark unchanged. It is a temporary text fallback until an official logo asset is supplied.
- Keep the palette tokens centralized in `src/app/globals.css` and mapped through `tailwind.config.ts`.
- Reuse the shared UI primitives and the Phosphor icon barrel for new controls.
- Do not store image binaries in source or fake successful authentication.
- Keep responsive behavior and accessible labels, roles, and focus states intact.

## Scope boundary

Do not add backend behavior, real checkout, customer accounts, payment gateways, inventory, or production integrations without an explicit task. Do not invent API responses or replace mock data with unverified production data.

## Engineering rules

- Keep every source file under 150 lines; split focused modules when a file grows beyond that limit.
- Give each source file one clear responsibility and keep exports and dependencies explicit.
- Do not add source-code comments; prefer clear names and simple structure.
- Keep TypeScript strict, avoid `any`, and do not suppress type errors.
- Keep documentation accurate and update it when behavior or commands change.
- Read `AGENTS.md`, `README.md`, relevant `docs/`, and `git status` before every task.

## Repository hygiene

- Keep private planning and agent state out of Git: `TASKS.md`, `DEVELOPMENT_ROADMAP.md`, `.opencode/`, scratch files, session state, and local task notes are ignored.
- Do not commit `.env` files, credentials, tokens, private keys, generated build output, dependency directories, or machine-local state.
- `AGENTS.md` is the only agent-specific file intended for publication.
- Never deploy, publish, push, modify production services, or create a Git commit unless explicitly requested.
- Before finishing, inspect the diff, run the real project checks, and report only actual results.
