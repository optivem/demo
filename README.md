# Optivem demos

[![pipeline](https://github.com/optivem/demo/actions/workflows/pipeline.yml/badge.svg)](https://github.com/optivem/demo/actions/workflows/pipeline.yml)

Demo web apps by Optivem, all at **https://demo.optivem.com**. Each demo is a small, phone-first app for one line of work, with invented data. AI suggests, a person decides.

This repo holds the hub site (a small Vite + React app) and **the demo-app standard**: the checklist every demo repo meets.

## Demo apps

| Demo | Live | Repo | Languages | Meets the standard |
|------|------|------|-----------|--------------------|
| Finance: bookkeeping, tax, month-end close and controlling for finance teams | [finance.optivem.com](https://finance.optivem.com) | [optivem/finance](https://github.com/optivem/finance) | English, German, French, Serbian (Cyrillic) | partly: 2 gaps (checked 2026-12-01), see [issues](https://github.com/optivem/finance/issues?q=label%3Astandard) |
| Electro: field reports, hours and billing, measurements and worker papers for an electrical contractor | [electro.optivem.com](https://electro.optivem.com) | [optivem/electro](https://github.com/optivem/electro) | Serbian (Cyrillic), German | partly: 1 gap (checked 2026-12-01), see [issues](https://github.com/optivem/electro/issues?q=label%3Astandard) |

## How we build it

| Demo | Live | Repo | Languages | Meets the standard |
|------|------|------|-----------|--------------------|
| Shop: a small online shop built in Java, .NET and TypeScript, as a monolith and as frontend + backend, with acceptance tests and a CI/CD pipeline to production ([guided tour](https://github.com/optivem/shop/blob/main/docs/tour.md)) | [shop.optivem.com](https://shop.optivem.com) | [optivem/shop](https://github.com/optivem/shop) | English, Serbian (Cyrillic), German, French | not in scope: a multi-language reference system on Google Cloud Run, not a phone-first Vite app |

## The demo-app standard

Every demo app in the `optivem` org meets all of these. Where a demo deviates, its README says so and why.

### Stack

- [ ] Vite + React 19 + TypeScript + React Router 7, function components and hooks.
- [ ] Tailwind 4, Radix UI, shadcn-style `src/components/ui/` (`class-variance-authority`, `clsx`, `tailwind-merge`, `components.json`).
- [ ] `--t-*` theme tokens in `src/styles/theme.css`, light and dark. Each demo has its own look.
- [ ] Light theme by default, whatever the OS setting: business and finance software is light by convention (dense tables read best as dark text on a light surface, and the screen matches the printed document). Dark is opt-in through a toggle in the top bar, remembered in localStorage and applied before first paint, so there is no flash.
- [ ] i18next with JSON locales.

### Structure

- [ ] **Screens:** one folder per module, `src/screens/<slug>/` with `index.tsx`, `data.ts`, `logic.ts`, `style.css`, `i18n/<lang>.json` (the namespace is the folder name), picked up as routes automatically.
- [ ] **Registry:** `src/registry/modules.ts` (slug + area) drives the sidebar and the home page.
- [ ] **Locales:** shared strings in `src/locales/common/<lang>.json`, the rest per screen; `scripts/check-i18n.mjs` fails the build on a missing key.
- [ ] **Module template:** `src/module-template/` holds the shared flow: the decision hook (`useDecisions`), audit log, confidence chip and meter, decision buttons, KPI tiles, tables that become cards on phones (`StackTable`), suggestion queue and tabs, empty state, validation message, the "AI suggests, a person decides" note, help page, CSV export.
- [ ] **Mock API:** MSW serves `/api/<slug>` from seed data (`src/mocks/`); screens read it through `src/lib/api.ts` + `useApi`; decisions persist in the mock store.
- [ ] **Docs:** `docs/components.md` (shared components + "Adding a module" recipe) and `docs/demo-constraints.md`.

### Quality

- [ ] Phone first: no horizontal scroll at 360px, 44px tap targets; phones get a top bar and drawer, desktop a left sidebar.
- [ ] Playwright smoke test of every route at 360 and 1280px, light and dark, in every language: no horizontal scroll, no console errors.
- [ ] GitHub Actions: build (with the i18n check) + smoke test on every push to `main`.

### Hosting and workflow

- [ ] Cloudflare Pages: build `npm run build`, output `dist`, custom domain `<name>.optivem.com`, SPA fallback; a push to `main` is the deploy.
- [ ] `CLAUDE.md`: work on `main` only (no branches or PRs), commit with `gh optivem commit`, backlog in GitHub issues (not plan files).
- [ ] The README has a "Part of [Optivem demos](https://demo.optivem.com)" line and points to this standard.
- [ ] MIT license: a `LICENSE` file, "Copyright (c) <year> Optivem".

### Content rules

- [ ] All data, companies and people are invented; never name a real employer, client or person. The repo is public.
- [ ] AI suggests, a person decides: every suggestion shows its reason and confidence, and every decision is logged.
- [ ] Simplified domain rules (limits, legal lists) are labelled on screen as simplified, not advice.

## Starting a new demo

1. Create the repo: `gh repo create optivem/<name> --public`.
2. Copy the structure from an existing demo (`src/registry/`, `src/module-template/`, `src/mocks/`, `src/lib/`, `scripts/check-i18n.mjs`, `tests/smoke/`, `.github/workflows/pipeline.yml`, `CLAUDE.md`), then give it its own look in `src/styles/theme.css`.
3. Tick every box above, or note the deviation and why in the demo's README.
4. Deploy it on Cloudflare Pages: see [Cloudflare Pages setup](#cloudflare-pages-setup), with the demo-app settings.
5. Add the demo to the table above and to `src/demos.ts` with `section: "ai"` (the hub shows one card per entry), and save a 1280×800 light-theme screenshot of it as `public/screens/<name>.jpg`.

## The hub site

The hub is a one-page Vite + React 19 + TypeScript + Tailwind 4 app, the same stack as the demos. The demo list lives in `src/demos.ts`. It has no router, i18n or mock API: the full standard applies to demo *apps*, not to the hub. `npm run build` writes it to `dist/`, CI builds on every push, and a push to `main` is the deploy.

```sh
npm install
npm run dev     # dev server
npm run build   # type-check and build to dist/
```

## Cloudflare Pages setup

The same steps and settings work for the hub and for every demo app; only the repo and the domain differ.

1. In the Cloudflare dashboard, open **Workers & Pages** and choose **Create** → **Pages** → **Connect to Git**.
2. Pick GitHub and the repo (`optivem/demo`, or `optivem/<name>` for a demo app). If it isn't in the list (a new repo), click **Add account / configure** and give the Cloudflare GitHub app access to it.
3. Set the project name (it becomes `<project>.pages.dev`), production branch `main`, and the build settings:

   | Setting | Hub (`optivem/demo`) | Demo app (`optivem/<name>`) |
   |---------|----------------------|-----------------------------|
   | Framework preset | **React (Vite)** | **React (Vite)** |
   | Build command | `npm run build` | `npm run build` |
   | Build output directory | `dist` | `dist` |
   | Environment variable | `NODE_VERSION` = `22` | `NODE_VERSION` = `22` |

   Pick **React (Vite)** in the **Framework preset** dropdown: it fills in `npm run build` and `dist`. Check both fields match the table, then add the environment variable under **Environment variables (advanced)**.

   `NODE_VERSION` matches the Node version in CI: Vite needs a recent Node, and Cloudflare's default build image may be older.

4. Click **Save and Deploy** and wait for the first build to go green. It gives you a `<project>-xxx.pages.dev` URL.
5. In the project, open **Custom domains** → **Set up a custom domain**, enter `demo.optivem.com` (or `<name>.optivem.com`) and **Activate domain**. `optivem.com` is already on Cloudflare, so it creates the CNAME record itself.
6. Wait until the domain shows **Active** (usually a few minutes, while the certificate is issued), then open it.

Notes:

- **SPA fallback:** a demo app needs no extra config. When the output has no top-level `404.html`, Cloudflare Pages serves `index.html` for unknown paths, so deep links to React Router routes work.
- **Deploys:** every push to `main` deploys to production. Pushes to other branches get preview URLs, but the demos work on `main` only.
