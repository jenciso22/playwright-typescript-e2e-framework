# playwright-typescript-e2e-framework

Playwright + TypeScript E2E suite for https://www.saucedemo.com, using the Page Object Model. See README.md for structure and coverage.

## Commands

- `npm test`: run the suite (the `setup` project logs in first, then `chromium`)
- `npx playwright test tests/<file>.spec.ts`: run one spec
- `npm run test:smoke`: run only the `@smoke` tests
- `npm run lint` and `npm run typecheck`: run both after any change; the pre-commit hook and CI run them too. Don't bypass the hook with `--no-verify`.

## Test conventions (follow these when writing or fixing tests)

- **Import `test`/`expect` from `../fixtures/baseTest`**, never from `@playwright/test` (`tests/auth.setup.ts` is the only exception).
- **Use the fixtures, not `new XPage(page)`:**
  - Logged-out flows (login): `loginPage`, `inventoryPage` (on the plain `page`).
  - Logged-in flows: `loggedInPage` (inventory), `cartPage`, `checkoutStepOnePage`, `checkoutStepTwoPage`, `checkoutCompletePage`. (Exception: `tests/e2e.spec.ts` does a real login on the plain `page`, so it builds its page objects with `new XPage(page)`.) They share `authenticatedPage`, which already holds a `standard_user` session, so **don't log in again in these tests**. For URL assertions use `expect(authenticatedPage).toHaveURL(...)`.
  - `problem_user` flows: `problemInventoryPage` (on `problemUserPage`, which holds a saved `problem_user` session). Assert the correct store behaviour and mark tests that hit a known bug with `test.fail(true, 'problem_user bug: ...')`.
- **Locators live only in `pages/`.** Specs call page-object methods and getters. If a test needs an element that has no locator yet, add it to the right page object (header elements go in `pages/components/navHeader.ts`) and don't put a selector in the spec.
- **Locator preference:** `[data-test="..."]` (SauceDemo has these almost everywhere), then `getByRole`/`getByPlaceholder`. No CSS class or XPath selectors.
- **Data:** usernames and the password come from `test-data/users.ts`, product names from `test-data/products.ts`. Add new entries there rather than hard-coding strings in specs. Parse prices with `utils/currency.ts`.
- **Assertions:** use web-first assertions (`await expect(locator).toHaveText(...)`). No `waitForTimeout`.
- **Tags:** tag a test `{ tag: '@smoke' }` only if it covers the critical path (login, add to cart, checkout).
- **Naming:** specs go in `tests/<area>.spec.ts`, with a `test.describe('<Area> Tests')` block and test titles in plain-English sentences (e.g. `'removing an item from the cart'`). Add to an existing spec when the area already has one.

## AI test agents

`.claude/agents/playwright-test-{planner,generator,healer}.md` were created by `npx playwright init-agents --loop=claude` and use the `playwright-test` MCP server in `.mcp.json`. The seed is `tests/seed.spec.ts`.

- **Planner** saves Markdown plans to `specs/`.
- **Generator** records the browser actions it performs. It has no Edit tool, so its output is raw `page.*` code. **After generating, refactor each new spec to the conventions above** (fixtures, page objects, test-data), then merge it into the matching `tests/<area>.spec.ts` and run it plus `npm run typecheck`.
- **Healer** fixes failing tests. A locator fix belongs in the page object, not in the spec. If the app is actually broken (e.g. `problem_user` bugs), mark the test `test.fail()` with a comment explaining why. Don't weaken the assertion.

Re-running `init-agents` overwrites the agent files, so keep project rules here and not in those files.
