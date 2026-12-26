import { test, expect } from '../fixtures/baseTest';

/**
 * Seed for the Playwright test agents (planner / generator / healer).
 * They run this test to get a ready page, then explore from there.
 * Starts logged out on the login page, the "fresh state" every plan assumes.
 */
test.describe('Seed', () => {
  test('seed', async ({ loginPage }) => {
    await loginPage.open();
    await expect(loginPage.loginButton).toBeVisible();
  });
});
