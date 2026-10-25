# Architecture

**Status:** active development; frontend prototype only.

## Overview

Krist is a single Next.js 14 application using the App Router. It has no backend in this repository, no database, and no server actions. All catalogue data is typed mock data, and all purchase-like flows are local interface previews.

```text
Browser
  |
  +-- Next.js App Router (src/app)
        |
        +-- Server route shells
        |     +-- layout.tsx: metadata, lang/dir, global CSS, preference script
        |     +-- page.tsx: homepage wrapper
        |     +-- products/[slug]/page.tsx: generateStaticParams + notFound
        |     +-- checkout, login, register, forgot-password, enter-otp
        |
        +-- Client components (src/components)
              +-- ThemeLocaleProvider: locale/theme context + localStorage
              +-- StorefrontHome: query, category, local cart count, toast
              +-- Header/Footer/Hero/sections/product UI
              +-- Auth forms -> src/lib/api/auth.ts
              |
              +-- Typed data (src/data) and formatting/localization (src/lib)
```

## Rendering model

- `src/app/layout.tsx` is a server component. It sets root metadata, imports global and route styles, and injects a small `beforeInteractive` script that restores locale and theme preferences before hydration.
- Most route files are thin server components that compose client components.
- `StorefrontHome`, `Header`, `Footer`, product detail pieces, checkout, and authentication forms are client components because they use state, effects, or browser APIs.
- `src/app/products/[slug]/page.tsx` generates all eight product routes at build time. There is no runtime data fetching, revalidation, or dynamic catalogue.

## State and data flow

### Homepage

`StorefrontHome` owns:

- `query`: search text from the header.
- `activeCategory`: category filter.
- `cartCount`: a local counter incremented by product add buttons.
- `notice`: transient toast message.

The filtered product list is derived with `useMemo` and passed to `FeaturedProducts`. `BestSellersSection` always renders the same first eight mock products. Cart state does not leave `StorefrontHome`; the checkout route uses a separate hard-coded basket.

### Product detail

`ProductDetail` receives a mock `Product` from the route. Gallery selection, quantity, add-to-cart notice, and review form state are local. The product page header receives a no-op search callback and a zero cart count, so those controls are not connected to the homepage or checkout.

### Checkout

`CheckoutPage` owns a local `CheckoutItem[]` initialized from `demoCheckoutItems`. Quantity and removal controls update that array. Subtotal and total are derived in `CheckoutSummary`; the payment button only displays a notice.

### Authentication

`ThemeLocaleProvider` supplies translations. Forms validate input locally and call `src/lib/api/auth.ts`:

- `login()` -> `POST /auth/login`
- `register()` -> `POST /auth/register`
- `requestPasswordReset()` -> `POST /auth/forgot-password`
- `verifyOtp()` -> `POST /auth/verify-otp`

The transport reads `NEXT_PUBLIC_API_BASE_URL`, validates response payloads with type guards, and returns a discriminated `AuthResult`. It does not store tokens or create a session. Without a base URL, every call returns an `unavailable` result.

## Localization and theming

- Persian is the default locale; the root document uses `lang="fa"` and `dir="rtl"`.
- `translations` in `src/lib/localization.ts` merges storefront and authentication dictionaries.
- `ThemeLocaleProvider` persists `krist-locale` and `krist-theme` in `localStorage` and updates `html.lang`, `html.dir`, `data-locale`, and `data-theme`.
- Component CSS uses `html[data-locale='en']` and `html[data-theme='dark']` selectors where layout or colors need to change.
- Product names and descriptions are localized in `src/data/product-translations.ts`. Some interface copy and footer links remain hard-coded.

## Styling boundaries

- `src/app/globals.css` defines the design-system palette, semantic aliases, Tailwind layers, and compatibility tokens.
- `src/app/storefront.css` contains shared storefront layout and dark-theme overrides.
- `src/app/homepage.css`, `src/app/product-detail.css`, and `src/app/checkout.module.css` contain route-specific presentation.
- `src/components/header.module.css` and `src/components/footer.module.css` scope component styles.
- `tailwind.config.ts` maps the CSS variables into Tailwind color utilities.
- Shared primitives live in `src/components/ui/` and use `cn()` for class composition.

There is no CSS-in-JS runtime and no component library dependency.

## Module responsibilities

| Path | Responsibility |
| --- | --- |
| `src/app` | Routing, metadata, page composition, route CSS |
| `src/components/providers` | Locale/theme context and persistence |
| `src/components/ui` | Reusable controls and slider behavior |
| `src/components/auth` | Authentication layout, forms, validation, messages |
| `src/data` | Typed mock catalogue, translations, media, checkout fixtures |
| `src/lib/api` | HTTP transport and image-reference contract |
| `src/lib` | Formatting, localization, class utilities |

## Architectural constraints

- Keep mock data out of presentation components.
- Keep the authentication transport boundary in `src/lib/api/`.
- Do not add backend behavior, real checkout, payments, account sessions, or inventory without an explicit task.
- Do not fake successful authentication or a completed order.
- Keep each source file under 150 lines and give it one responsibility.
