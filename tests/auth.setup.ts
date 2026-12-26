import { test as setup, expect } from '@playwright/test';
import { LoginPage } from '../pages/loginPage';
import { InventoryPage } from '../pages/inventoryPage';
import { users, PASSWORD } from '../test-data/users';
import { STORAGE_STATE_PATH, PROBLEM_USER_STORAGE_STATE_PATH } from '../config/auth';

const sessions = [
  { username: users.standard, path: STORAGE_STATE_PATH },
  { username: users.problem, path: PROBLEM_USER_STORAGE_STATE_PATH },
];

for (const { username, path } of sessions) {
  setup(`authenticate as ${username}`, async ({ page }) => {
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);

    await loginPage.open();
    await loginPage.login(username, PASSWORD);
    await expect(inventoryPage.title).toBeVisible();

    await page.context().storageState({ path });
  });
}
