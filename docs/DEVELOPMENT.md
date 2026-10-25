# Local development

## Prerequisites

- Node.js 18.17 or newer (verified with Node.js 24.15.0)
- npm 9 or newer (verified with npm 12.0.2)
- A modern browser

## First setup

```bash
npm ci
cp .env.example .env.local
npm run dev
```

The environment file is optional. The app runs without it and reports that authentication is unavailable.

Open `http://localhost:3000`.

## Daily workflow

```bash
npm run lint
npm run typecheck
npm run build
```

Use `npm run dev` while working. Use `npm run build` and `npm start` to verify the production output.

## Environment

`NEXT_PUBLIC_API_BASE_URL` is the only supported variable. It is public and must never contain a secret. See [CONFIGURATION.md](CONFIGURATION.md).

## Manual smoke check

With a production or development server running, verify:

1. `/` loads and the Persian RTL layout is default.
2. The language control switches between Persian RTL and English LTR.
3. The theme control switches light/dark and survives a reload.
4. Header search filters the featured products on the homepage.
5. Category filter buttons update the featured product grid.
6. Add buttons increment the local header badge and show a toast.
7. A product card opens `/products/[slug]`; gallery thumbnails and quantity controls respond.
8. `/checkout` allows quantity changes and item removal and shows the demo totals.
9. `/login`, `/register`, `/forgot-password`, and `/enter-otp` render and validate empty input.
10. An unknown product slug returns the product not-found page.

Do not treat steps 5-9 as verified commerce behavior. They demonstrate local UI only.

## Common tasks

### Add or change a mock product

1. Update `Product` records in `src/data/products.ts`.
2. Add corresponding media entries in `src/data/product-media.ts` if the product uses the gallery.
3. Add English copy in `src/data/product-translations.ts`.
4. Rebuild and check the generated product route.

### Add a translation

Add the key to both `storefrontFa` and `storefrontEn` in `src/lib/translations/storefront.ts`, or to both authentication dictionaries. The English object is typed against the Persian keys, so missing keys fail type checking.

### Add a control

Reuse `Button`, `Input`, `Select`, `Textarea`, and `Field` from `src/components/ui/`. Use the Phosphor icon barrel in `src/components/icons.tsx` rather than importing icon variants directly.

## Troubleshooting

### Authentication always says the service is unavailable

`NEXT_PUBLIC_API_BASE_URL` is empty or the configured backend is unreachable. This repository does not include a backend.

### External images do not load

Some product and authentication artwork is loaded from Unsplash. Network access, CSP, and third-party availability can affect those images. Local category and hero assets are under `public/images/`.

### Build fails after changing types

Run `npm run typecheck` first. The repository uses strict TypeScript and does not permit suppression.

### Stale generated types

Remove the generated `.next` directory and rebuild. Do not commit `.next`, `node_modules`, or `*.tsbuildinfo`.
