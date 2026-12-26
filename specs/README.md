# Specs

Markdown test plans written by the **playwright-test-planner** agent (see `.claude/agents/`). The planner explores the app in a real browser and records scenarios, steps and expected results here; the **generator** agent then turns a plan into specs under `tests/`.

| Plan | Covers |
|---|---|
| [`problem-user.md`](problem-user.md) | 37 scenarios for `problem_user`, SauceDemo's deliberately broken account: login, inventory, product details, cart and checkout, each bug verified in the browser |
