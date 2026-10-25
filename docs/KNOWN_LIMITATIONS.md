# Known limitations

Krist is an active work in progress. The items below are intentional gaps or unverified areas, not a production defect list.

## Product and commerce

- There is no backend, database, ORM, migration, seed, or inventory system.
- The catalogue contains eight typed mock products in `src/data/products.ts`.
- Prices, badges, availability, and descriptions are fixtures. Availability always renders as "in stock" on product pages.
- Search and category filtering run only on the homepage and only over the mock list.
- `/explore` is linked from the header, shop dropdown, category cards, and deal banner but does not exist.
- There is no product listing page, sorting, pagination, price range, or URL-backed filter state.
- There is no persistent cart, shared cart store, saved cart, or cross-route cart handoff.
- The checkout route uses a hard-coded demo basket and cannot create an order.
- Coupon entry never applies a discount.
- Payment, shipping selection, tax, address validation, and order confirmation are not implemented.
- Favorites and newsletter controls are visual placeholders with no submit behavior.
- Reviews are demo content; submitting the form explicitly reports that nothing was sent.

## Authentication

- Login, registration, password recovery, and OTP screens exist, but no backend is included.
- Without `NEXT_PUBLIC_API_BASE_URL`, every authentication request returns "service unavailable".
- Successful responses are not followed by a session, token persistence, redirect to an account area, or protected routes.
- There is no account page, order history, address book, or saved favorites.
- The backend contract has not been exercised against a real implementation.
- There is no rate limiting, lockout behavior, CSRF strategy, or server-side authorization in this repository.

## Content and localization

- Persian is the default and most complete locale. English coverage is partial; some labels, footer links, and copy remain hard-coded.
- Product names and descriptions have English translations; checkout and review copy is localized inline in components.
- The Krist wordmark is a text-only temporary fallback. No official logo asset is present.
- Hero and category images are temporary local assets. Product and authentication images reference Unsplash URLs.
- Image licensing, model releases, and production usage rights have not been verified.
- Footer links and several navigation anchors point to placeholder anchors rather than completed pages.
- The `hello@krist.ir` address in the footer is source content, not a verified support or security channel.

## Engineering and operations

- No automated tests or coverage reporting.
- No automated dependency, secret, or vulnerability scanning in CI.
- The CI workflow is configured, but its first GitHub Actions run was blocked before job start by the account's billing/spending limit and remains unverified.
- `npm audit` reports 8 advisories (1 critical, 4 high, 3 moderate), including 2 runtime advisories in Next.js 14.2.35 and its bundled PostCSS. The offered fix is a breaking Next.js 16 upgrade and has not been applied.
- No browser, accessibility, visual regression, or performance testing.
- Lint uses a small custom flat configuration and does not include the full Next.js ESLint rule set.
- No error monitoring, analytics, structured logging, or observability.
- No security headers, Content Security Policy, HSTS, or image host allowlist.
- No deployment configuration, environment runbook, or production hosting decision.
- No sitemap, robots policy, canonical URL strategy, or per-route Open Graph assets.
- External images depend on third-party availability and network access.
- Some interactions use component-local state that resets on navigation or reload.
- Product page header search and cart controls are disconnected from the homepage state.
- Node.js 18.17+ is the documented minimum; only Node.js 24.15.0 was verified locally.

## Repository status

- Package version `0.1.0` is an internal development version, not a release.
- No Git tag, GitHub release, or production deployment has been created.
- No license is granted. The project is private and proprietary.
