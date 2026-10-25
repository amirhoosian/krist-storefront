# Contributing

Krist is an active work in progress. Contributions should improve the existing frontend prototype without implying that unfinished commerce or authentication behavior is production-ready.

## Before you start

1. Read [AGENTS.md](AGENTS.md), [README.md](README.md), and the relevant documents in `docs/`.
2. Check `git status` and preserve unrelated work.
3. Confirm the change is within the current frontend scope. Backend, payment, inventory, real checkout, and account-system work require an explicit task.

## Setup

```bash
npm ci
cp .env.example .env.local
npm run dev
```

Do not commit `.env.local` or any credential. See [docs/DEVELOPMENT.md](docs/DEVELOPMENT.md).

## Branches and commits

- Branch from `main` using a descriptive name, for example `feat/product-filter-state` or `fix/header-focus-order`.
- Use conventional commit messages such as `feat: add product filter state` or `docs: clarify auth setup`.
- Keep commits focused. Do not mix documentation, formatting, dependency, and behavior changes without a reason.
- Do not force-push shared branches, rewrite published history, or commit generated output.
- Clearly mark work-in-progress behavior in the commit body or documentation when it is not complete.

## Coding conventions

- Keep every source file under 150 lines and give it one clear responsibility.
- Keep TypeScript strict. Do not use `any` or suppress type errors.
- Do not add source-code comments; use clear names and simple structure.
- Reuse `Button`, `Input`, `Select`, `Textarea`, and `Field` from `src/components/ui/`.
- Reuse the Phosphor icon barrel in `src/components/icons.tsx`.
- Keep mock data in `src/data/` and presentation in `src/components/`.
- Use `formatPrice()` for تومان amounts.
- Preserve Persian RTL defaults, English LTR support, responsive behavior, visible focus states, and accessible labels and roles.
- Use CSS logical properties where practical and keep palette values centralized in `src/app/globals.css`.
- Update documentation when setup, commands, routes, configuration, or limitations change.

## Checks

Run all existing checks before opening a pull request:

```bash
npm run lint
npm run typecheck
npm run build
```

There is no automated test suite. Perform the manual smoke check in [docs/DEVELOPMENT.md](docs/DEVELOPMENT.md#manual-smoke-check) for user-facing changes. Report exactly what you ran; do not describe untested behavior as verified.

## Pull requests

Include:

- The problem and the intended user-visible result.
- The scope boundary and any intentionally unfinished parts.
- The exact checks run and their results.
- Screenshots or recordings for visual changes when available.
- Notes on accessibility, RTL/LTR, responsive behavior, and external assets.
- Confirmation that no secrets, environment files, generated output, or private agent/planning files are included.

Keep pull requests small enough to review. Do not deploy, publish packages, or create releases as part of a contribution unless explicitly asked.

## Private repository artifacts

`AGENTS.md` is the only agent-specific file intended for publication. Keep `TASKS.md`, `DEVELOPMENT_ROADMAP.md`, `.opencode/`, scratch files, and session state local; they are ignored by Git.
