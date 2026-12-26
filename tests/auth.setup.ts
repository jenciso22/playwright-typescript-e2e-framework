import { test as setup } from '@playwright/test';
import { LoginPage } from '../pages/loginPage';
import { InventoryPage } from '../pages/inventoryPage';
import { users, PASSWORD } from '../test-data/users';
import { STORAGE_STATE_PATH } from '../config/auth';

setup('authenticate as standard user', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const inventoryPage = new InventoryPage(page);

  await loginPage.open();
  await loginPage.login(users.standard, PASSWORD);
  await inventoryPage.title.waitFor();

  await page.context().storageState({ path: STORAGE_STATE_PATH });
});
