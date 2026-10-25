# Configuration

## Environment variables

| Variable | Required | Default | Build/runtime behavior |
| --- | --- | --- | --- |
| `NEXT_PUBLIC_API_BASE_URL` | No | Empty | Inlined into the browser bundle at build time |

Use `.env.local` for local values. `.env` and `.env.*` are ignored, with an exception for the placeholder-only `.env.example`.

Because the variable is prefixed with `NEXT_PUBLIC_`, it is visible to every browser visitor. Do not place API secrets, private tokens, or credentials in it.

When the value is empty, `src/lib/api/auth.ts` returns an `unavailable` result and the authentication forms display a localized service-unavailable message. No other feature depends on the variable.

## Authentication transport contract

The frontend sends JSON `POST` requests to `${NEXT_PUBLIC_API_BASE_URL}/auth/...` with:

```http
Content-Type: application/json
Accept: application/json
```

No authentication header is sent and no cookie/credential mode is configured. The backend must provide CORS for the storefront origin if it is hosted separately.

### Requests

| Function | Endpoint | Body |
| --- | --- | --- |
| `login` | `/auth/login` | `{ identifier, password, remember? }` |
| `register` | `/auth/register` | `{ firstName, lastName, email, password, termsAccepted }` |
| `requestPasswordReset` | `/auth/forgot-password` | `{ email }` |
| `verifyOtp` | `/auth/verify-otp` | `{ email, code }` |

### Accepted responses

The transport accepts either a direct payload or a payload wrapped in `data`.

- Login and registration: an object with `user.id` as a string; optional `user.name`, `user.email`, `user.phone`, and `token`.
- Password recovery: an object with `email` as a string; optional `requestId`.
- OTP verification: an object with `verified: true`; optional `token`.

HTTP 400 is treated as invalid input. Other non-success statuses are treated as request failures. If the response body is not valid JSON or does not match the expected shape, the client reports an error.

There is no retry, timeout, abort controller, refresh flow, or token storage in this repository. A compatible backend is not included.

## Browser storage

| Key | Values | Purpose |
| --- | --- | --- |
| `krist-locale` | `fa`, `en` | Persist the selected locale |
| `krist-theme` | `light`, `dark` | Persist the selected theme |

The values are read defensively. Invalid values fall back to Persian and light theme. Clearing site storage restores those defaults.

## Next.js configuration

`next.config.mjs` only enables React strict mode. There are no custom image domains, rewrites, redirects, headers, or environment injection rules.

Storefront images use plain `<img>` elements and external Unsplash URLs, so Next.js image optimization is not involved. The local hero and category assets are served from `public/images/`.

## Application constants

- Delivery charge in the checkout preview: `demoDeliveryCharge` in `src/data/checkout.ts`.
- Mock product prices: numeric تومان values in `src/data/products.ts`.
- Currency formatting: `src/lib/format.ts` using `Intl.NumberFormat('fa-IR')`.

These values are presentation fixtures, not commerce configuration.
