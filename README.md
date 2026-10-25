# Krist Storefront

**ACTIVE DEVELOPMENT — WORK IN PROGRESS — NOT PRODUCTION READY**

Krist is a Persian-first, RTL storefront prototype for an Iranian lifestyle e-commerce concept. It explores an editorial, design-led shopping experience with Persian RTL and English LTR presentation, typed mock catalog data, and frontend-only shopping flows.

The repository is suitable for design review, frontend collaboration, and continued prototyping. It is not a functioning shop: there is no backend, persistent cart, real authentication, inventory, payment, or order processing.

## Table of contents

- [Status and intended use](#status-and-intended-use)
- [Implemented and partial features](#implemented-and-partial-features)
- [Technology stack](#technology-stack)
- [Getting started](#getting-started)
- [Configuration](#configuration)
- [Available scripts](#available-scripts)
- [Routes](#routes)
- [Project structure](#project-structure)
- [Architecture](#architecture)
- [Data and integrations](#data-and-integrations)
- [Quality checks](#quality-checks)
- [Security](#security)
- [Known limitations](#known-limitations)
- [Contributing](#contributing)
- [License](#license)
- [Documentation](#documentation)

## Status and intended use

Krist is an early-stage storefront foundation. The current implementation is a static/client-side Next.js application that uses typed mock data and temporary imagery. Search, filters, cart counts, checkout, reviews, and newsletter interactions are demonstrations of the interface; they do not create orders or send data to a commerce backend.

Intended users:

- Designers and product collaborators reviewing the Persian RTL and English LTR storefront direction.
- Frontend developers continuing the Next.js implementation.
- A future backend team that needs a typed UI and API boundary to integrate against.

## Implemented and partial features

| Area | Status | What actually exists |
| --- | --- | --- |
| Homepage | Implemented, mock data | Hero, category slider, bestsellers, editorial sections, featured products, newsletter band, footer |
| Search and category filter | Implemented, local only | Filters the eight mock products in client state; not URL-backed or server-side |
| Product catalogue | Partial, mock data | Eight typed products in `src/data/products.ts`; no catalogue API or inventory |
| Product detail pages | Implemented, static | SSG route `/products/[slug]` with gallery, quantity control, demo add notice, information, related products, review form preview |
| Cart | Demo only | Header count and toast update locally; no persistence, shared store, or checkout handoff |
| Checkout | Preview only | Demo items, quantity/remove controls, subtotal, fixed delivery charge, coupon message, no payment |
| Authentication UI | Implemented frontend | Login, registration, password recovery, and OTP screens with validation |
| Authentication transport | Integration seam only | Optional POST requests to `NEXT_PUBLIC_API_BASE_URL`; no backend, session, or token persistence in this repository |
| Theme and locale | Implemented, local | Light/dark theme and Persian/English locale persisted in `localStorage` |
| Favorites | Placeholder | Icon and label only; no saved-items behavior |
| Newsletter | Placeholder | Visual form only; no submit handler or mailing integration |
| Reviews | Preview only | Demo review and a form that reports that nothing was sent |
| Shop/category navigation | Partial | Shop dropdown and category cards exist, but `/explore` is not implemented and returns 404 |
| Payments, shipping, inventory | Not implemented | No provider selection or business integration |

## Technology stack

- Next.js 14 (App Router)
- React 18
- TypeScript 5 in strict mode
- Tailwind CSS 3 with centralized CSS variables and custom design tokens
- CSS Modules and route-level global CSS for editorial layouts
- `@phosphor-icons/react` regular-weight icons through `src/components/icons.tsx`
- `clsx` and `tailwind-merge` for class composition
- npm with a committed `package-lock.json`

There is no database, ORM, migration system, server API, or test runner in the repository.

## Getting started

### Prerequisites

- Node.js 18.17 or newer. The current development environment was verified with Node.js 24.15.0.
- npm 9 or newer. Verification used npm 12.0.2.
- A modern browser for the manual smoke check.

### Install and run

```bash
npm ci
cp .env.example .env.local
npm run dev
```

Open `http://localhost:3000`.

`cp .env.example .env.local` is optional. Leaving `NEXT_PUBLIC_API_BASE_URL` empty is the expected default and keeps the authentication forms in their unavailable state.

### Production build locally

```bash
npm run build
npm start
```

## Configuration

The only application environment variable is:

| Variable | Required | Default | Purpose |
| --- | --- | --- | --- |
| `NEXT_PUBLIC_API_BASE_URL` | No | Empty | Base URL for the optional authentication backend |

This value is compiled into the browser bundle because of the `NEXT_PUBLIC_` prefix. Never place secrets in it. When set, the app sends JSON POST requests to:

- `/auth/login`
- `/auth/register`
- `/auth/forgot-password`
- `/auth/verify-otp`

The expected response shape and validation behavior are documented in [docs/CONFIGURATION.md](docs/CONFIGURATION.md). The backend contract is not implemented or verified in this repository.

## Available scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the Next.js development server |
| `npm run build` | Create a production build and run Next.js build-time checks |
| `npm start` | Serve a completed production build |
| `npm run lint` | Run ESLint with the repository's flat configuration |
| `npm run typecheck` | Run `tsc --noEmit` in strict mode |
| `npm test` | Not available; no test script or test suite exists |

## Routes

| Route | Rendering | Notes |
| --- | --- | --- |
| `/` | Static | Storefront homepage |
| `/products/[slug]` | SSG | Eight mock product pages generated with `generateStaticParams` |
| `/checkout` | Static | Demo checkout preview with hard-coded cart items |
| `/login` | Static shell | Login form; backend optional |
| `/register` | Static shell | Registration form; backend optional |
| `/forgot-password` | Static shell | Password recovery form; backend optional |
| `/enter-otp` | Static shell | Six-digit OTP preview; backend optional |

`/explore` is linked from the navigation but is not implemented. A request for it returns 404.

## Project structure

```text
src/
  app/                     App Router routes, layout, metadata, global and route CSS
  components/
    auth/                  Authentication screens, shell, artwork, validation
    providers/             Theme and locale context with localStorage persistence
    ui/                    Shared Button, Input, Select, Textarea, Field, and Slider
    *.tsx                  Storefront, header/footer, product, cart, and checkout UI
  data/                    Typed mock products, translations, media, checkout fixtures
  lib/
    api/                   Authentication transport and image-reference types
    translations/          Persian and English dictionaries
    format.ts              Persian تومان currency formatting
    localization.ts        Locale definitions and translation lookup
  public/images/           Local hero and category imagery
```

## Architecture

- `src/app/layout.tsx` owns the document shell, root metadata, style imports, and the pre-hydration theme/locale script.
- Route files are mostly small server components. Interactive surfaces are marked `'use client'`.
- `ThemeLocaleProvider` keeps the selected locale and theme in React state and `localStorage`, updating `html.lang`, `html.dir`, `data-locale`, and `data-theme`.
- `StorefrontHome` owns the homepage search query, selected category, cart count, and toast state.
- Product pages are statically generated from `src/data/products.ts`; there is no runtime catalogue fetch.
- Authentication forms validate locally and delegate HTTP requests to `src/lib/api/auth.ts`. There is no client-side session store.
- Styling combines Tailwind tokens, global storefront CSS, route CSS, and CSS Modules. The palette is centralized in `src/app/globals.css` and mapped in `tailwind.config.ts`.

See [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) for module boundaries and data flow.

## Data and integrations

- Mock catalogue: `src/data/products.ts`
- Product media references: `src/data/product-media.ts`
- English product copy: `src/data/product-translations.ts`
- Checkout demo basket: `src/data/checkout.ts`
- Authentication artwork references: `src/data/auth-media.ts`
- Image reference contract: `src/lib/api/media.ts`

Product images are external Unsplash URLs; local hero and category images are WebP assets under `public/images/`. Asset licensing and final production imagery have not been verified.

## Quality checks

Run the existing checks before opening a pull request:

```bash
npm run lint
npm run typecheck
npm run build
```

On 2026-10-25, all three commands completed successfully in this working tree, and a production server returned HTTP 200 for the implemented routes. Product pages returned HTTP 200, unknown products returned 404, and `/explore` returned 404 as expected for an unimplemented route.

There are no automated unit, component, accessibility, or end-to-end tests. The build and manual smoke check are the current verification baseline. See [docs/TESTING.md](docs/TESTING.md).

A GitHub Actions workflow is configured to run `npm ci`, lint, typecheck, and build for pushes and pull requests targeting `main`. It requires available GitHub Actions minutes; see [docs/TESTING.md](docs/TESTING.md) for the current verification status.

## Security

- No credentials, tokens, or private keys are required to run the current frontend.
- Authentication requests are optional and depend entirely on an external service. No session, refresh-token, or credential storage exists in this repository.
- `NEXT_PUBLIC_API_BASE_URL` is public by design; do not put secrets in it.
- The app currently has no CSP, security headers, rate limiting, or server-side authorization.
- External image URLs and a future authentication API are third-party dependencies that require review before production.
- `npm audit` on 2026-10-25 reports 8 advisories (1 critical, 4 high, 3 moderate), including 2 runtime advisories (1 critical in Next.js and 1 high in its bundled PostCSS). The offered fix requires a breaking upgrade to Next.js 16, which has not been performed in this WIP checkpoint.

Report vulnerabilities privately as described in [SECURITY.md](SECURITY.md). Do not include credentials or personal data in a public issue.

## Known limitations

- No backend, database, order persistence, inventory, payment, shipping, or real account system.
- Cart state is local to individual components and is not shared or persisted.
- Checkout uses a hard-coded demo basket and cannot place an order.
- Authentication cannot succeed without a compatible backend; no session is retained after success.
- `/explore` is not implemented despite being linked from navigation and category cards.
- Search, filters, favorites, newsletter, and reviews are interface previews rather than working features.
- Product and authentication imagery is temporary, externally hosted in part, and not license-verified.
- The Krist wordmark is a text fallback; no official logo asset is present.
- Localization coverage is partial: some labels and data remain hard-coded in one language.
- No automated tests, browser matrix, performance budget, analytics, or error monitoring.
- No production deployment configuration or security-header policy.

See [docs/KNOWN_LIMITATIONS.md](docs/KNOWN_LIMITATIONS.md) for the full handoff list.

## Contributing

Read [CONTRIBUTING.md](CONTRIBUTING.md) before changing the project. Keep the scope frontend-only unless a backend task is explicitly agreed, preserve the Persian RTL and English LTR behavior, and run the real checks before requesting review.

## License

No license is granted. This is a private, proprietary work in progress. Do not copy, redistribute, or reuse the code, brand, or imagery without written permission from the repository owner.

## Documentation

- [Architecture](docs/ARCHITECTURE.md)
- [Local development](docs/DEVELOPMENT.md)
- [Configuration and authentication contract](docs/CONFIGURATION.md)
- [Testing and verification](docs/TESTING.md)
- [Known limitations](docs/KNOWN_LIMITATIONS.md)
- [Contributing](CONTRIBUTING.md)
- [Security policy](SECURITY.md)
- [Changelog](CHANGELOG.md)
