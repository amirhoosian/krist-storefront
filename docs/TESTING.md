# Testing and verification

## Current status

There is no automated unit, component, integration, accessibility, or end-to-end test suite. `package.json` has no test script, and the repository contains no test files or test runner configuration.

The verification baseline is:

```bash
npm run lint
npm run typecheck
npm run build
```

A manual or HTTP smoke check of the implemented routes is also required. The committed CI workflow runs the three commands above when GitHub Actions is available; it does not run browser tests.

## CI status

The CI workflow was accepted by GitHub on the initial push, but the job was not started. GitHub reported that recent account payments failed or the Actions spending limit must be increased. No workflow step executed, so CI is configured but unverified in this environment.

## Verified results

Verification date: 2026-10-25.

Environment:

- Node.js 24.15.0
- npm 12.0.2
- Next.js 14.2.35
- Linux development environment

| Check | Result |
| --- | --- |
| `npm run lint` | Passed with exit code 0 |
| `npm run typecheck` | Passed with exit code 0 |
| `npm run build` | Passed with exit code 0; 17 static pages generated |
| Production server route check | Implemented routes returned HTTP 200 |
| Unknown product route | Returned HTTP 404 with the product not-found page |
| `/explore` | Returned HTTP 404; the route is not implemented |
| `npm audit` | Failed: 8 advisories (1 critical, 4 high, 3 moderate) |
| `npm audit --omit=dev` | Failed: 2 runtime advisories (1 critical, 1 high) |

Routes checked over HTTP after `npm run build && npm start`:

- `/`
- `/checkout`
- `/login`
- `/register`
- `/forgot-password`
- `/enter-otp`
- `/products/ceramic-vase`
- `/products/does-not-exist` (expected 404)
- `/explore` (expected 404)

The server check confirms response statuses and server-rendered content. It does not confirm visual fidelity, interaction correctness in a real browser, accessibility compliance, or external image behavior.

### Dependency audit

`npm audit` is not a passing check in this checkpoint. The runtime report identifies advisories in the pinned Next.js 14.2.35 line and its bundled PostCSS. npm's proposed remediation is a breaking upgrade to Next.js 16.4.3, which would also require a React and routing migration. No forced upgrade was applied because it is outside this documentation and publication task. Treat dependency remediation as a dedicated engineering task before any deployment.

## Manual smoke check

Follow the checklist in [DEVELOPMENT.md](DEVELOPMENT.md#manual-smoke-check). Record browser version and viewport widths when reporting layout issues.

## What is not verified

- Pixel-level design fidelity against any reference frame.
- Mobile, tablet, and desktop visual regression.
- Keyboard-only and screen-reader behavior.
- Color contrast and WCAG conformance.
- State persistence across tabs or reloads for cart-like flows.
- Authentication success against a real backend.
- External image loading and licensing.
- Performance budgets, Core Web Vitals, and bundle regressions.
- Dependency vulnerability scanning.
- Cross-browser behavior in Safari or Firefox.

## Recommended next steps

1. Add a test runner and React component tests for formatting, localization, validation, and core interactions.
2. Add Playwright end-to-end coverage for homepage filtering, product navigation, theme/locale persistence, and checkout preview controls.
3. Add an automated accessibility check with axe.
4. Add dependency review and secret scanning to CI.
5. Add browser-based visual checks once the design reference is stable.
