# Security policy

## Project status

Krist is an active development prototype. It is not production-ready and has no supported release or security maintenance commitment.

## Reporting a vulnerability

Do not open a public issue containing exploit details, credentials, personal data, or private URLs.

Use GitHub's private vulnerability reporting for this repository if it is enabled. If it is not available, contact the repository owner through GitHub and ask for a private reporting channel before sharing sensitive details.

Include, when possible:

- A short description of the issue and its impact.
- The affected route, component, or file.
- Reproduction steps against the current `main` branch.
- Whether credentials, personal data, or third-party services are involved.
- A safe proof of concept that does not access other people's data or disrupt services.

Do not test against production infrastructure, attempt credential stuffing, or access data you do not own.

## Scope notes

- The repository contains no backend, database, payment integration, or production account system.
- Authentication requests are optional and are sent to an externally configured `NEXT_PUBLIC_API_BASE_URL`.
- The frontend does not persist tokens or create sessions.
- No secrets are required to run the project. `.env.local` is ignored.
- The `NEXT_PUBLIC_` prefix exposes a value to the browser. It must never contain a secret.
- External Unsplash images are third-party content.

## Known security limitations

- No Content Security Policy, security headers, or image host allowlist.
- No server-side authorization, CSRF protection, rate limiting, or session management in this repository.
- Authentication success depends on an external service whose implementation is not part of this project.
- No automated dependency, secret, or vulnerability scanning in CI.
- `npm audit` reports unresolved advisories in the pinned Next.js 14.2.35 and PostCSS versions. The suggested remediation is a breaking framework upgrade that has not been performed.
- No security review of final brand assets, user-generated content, or payment flows has been performed.

See [docs/KNOWN_LIMITATIONS.md](docs/KNOWN_LIMITATIONS.md) for the wider list of incomplete behavior.

## If a secret is exposed

Treat any committed credential as compromised. Remove it from active use, rotate it with the owning provider, and assess whether Git history or build artifacts contain it. Do not paste the secret into an issue, pull request, or chat.
