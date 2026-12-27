# playwright-typescript-e2e-framework

[![Playwright Tests](https://github.com/jenciso22/playwright-typescript-e2e-framework/actions/workflows/playwright.yml/badge.svg)](https://github.com/jenciso22/playwright-typescript-e2e-framework/actions/workflows/playwright.yml)
[![Test report](https://img.shields.io/badge/test%20report-latest-blue)](https://jenciso22.github.io/playwright-typescript-e2e-framework/)

End-to-end test suite for [saucedemo.com](https://www.saucedemo.com), built with Playwright, TypeScript, and the Page Object Model.

## Setup

```bash
npm install
npx playwright install --with-deps
```

Optionally, create a `.env` file to point at a different environment:

```
BASE_URL=https://www.saucedemo.com
```

## Running tests

```bash
npm test           # run the full suite (chromium)
npm run test:smoke # only the @smoke tests (critical path)
npm run test:headed
npm run test:ui    # Playwright's interactive UI runner
npm run report     # open the last HTML report
npm run lint       # Oxlint with eslint-plugin-playwright
npm run typecheck  # tsc -p . — no test run
```

Only the `chromium` project is currently enabled in `playwright.config.ts`; `firefox` and `webkit` are configured but commented out.

## Structure

- **`pages/`** — Page Object classes, one per SauceDemo page, extending `BasePage`. `pages/components/navHeader.ts` models the header (burger menu, logout, cart link/badge) shared by every page once a user is logged in.
- **`fixtures/baseTest.ts`** — a custom `test` extending Playwright's base test with one fixture per page object. `authenticatedPage` opens a browser context pre-loaded with a saved login session; `cartPage`, `checkoutStepOnePage`, `checkoutStepTwoPage`, `checkoutCompletePage`, and `loggedInPage` all derive from it, so any test that requests several of them together is guaranteed to share the same logged-in session.
- **`tests/auth.setup.ts`** — runs once before the other specs (see the `setup` project's `dependencies` in `playwright.config.ts`), logs in as `standard_user` and `problem_user`, and saves each session under `playwright/.auth/` (gitignored) for `authenticatedPage` and `problemUserPage` to reuse.
- **`test-data/`** — shared fixture data: demo user credentials (`users.ts`), product names (`products.ts`), checkout form data (`customers.ts`).
- **`utils/`** — small shared helpers, e.g. `currency.ts` for parsing `"$29.99"`-style price strings and `slug.ts` for building product `data-test` ids.
- **`config/auth.ts`** — the storage-state file path, shared by the setup script and the `authenticatedPage` fixture.

## Test coverage

| Spec | Covers |
|---|---|
| `login.spec.ts` | Valid/invalid/empty login, locked-out user, unauthenticated route access |
| `inventory.spec.ts` | Sorting (all four options), cart badge updates; `problem_user` bugs (images, sorting, add/remove per product, About link) as `test.fail()` tests generated from [`specs/problem-user.md`](specs/problem-user.md) |
| `cart.spec.ts` | Adding/removing items, continue shopping |
| `checkout.spec.ts` | Full checkout flow, validation errors, cancel flows |
| `e2e.spec.ts` | One full journey (real login → purchase → logout) as a canary for the whole critical path |

## AI test agents

The repo includes Playwright's test agents for [Claude Code](https://claude.com/claude-code), created by `npx playwright init-agents --loop=claude`:

- **planner** explores the app in a real browser and writes a Markdown test plan to `specs/` (example: [`specs/problem-user.md`](specs/problem-user.md))
- **generator** turns a plan into specs
- **healer** debugs failing tests and fixes them

They use the `playwright-test` MCP server (`.mcp.json`) and start from `tests/seed.spec.ts`. Project conventions for AI-written tests are in `CLAUDE.md`. Example prompt: *"Use the playwright-test-planner agent to plan tests for problem_user, save to specs/problem-user.md"*.

## Tags

Tests on the critical path (login, add to cart, checkout, the full journey) are tagged `@smoke` with Playwright's `tag` option. Run them with `npm run test:smoke`.

## Linting

`npm run lint` runs [Oxlint](https://oxc.rs) with [`eslint-plugin-playwright`](https://github.com/playwright-community/eslint-plugin-playwright) loaded as a JS plugin (`.oxlintrc.json`). It catches missing `await`s, `test.only`, `waitForTimeout`, non-web-first assertions and more. Oxlint is used instead of ESLint because the project is on TypeScript 7, which `typescript-eslint` doesn't support yet.

A **pre-commit hook** ([husky](https://typicode.github.io/husky/) + [lint-staged](https://github.com/lint-staged/lint-staged)) runs Oxlint on the staged files and then the type check, and blocks the commit if either fails. It's installed automatically by `npm install`. Tests aren't part of the hook; CI runs them.

## CI

`.github/workflows/playwright.yml` lints, type-checks and installs Chromium, then:

- **Pull requests** run only the `@smoke` tests, for fast feedback.
- **Pushes to `main`** run the full suite and publish the HTML report to GitHub Pages: **[latest test report](https://jenciso22.github.io/playwright-typescript-e2e-framework/)**. It's published even when tests fail, so failures can be inspected with their traces.

The report is also uploaded as a workflow artifact on every run.

## Related

API counterpart: [playwright-api-testing-framework](https://github.com/jenciso22/playwright-api-testing-framework), the same conventions applied to REST API testing.
