import { test, expect } from '../fixtures/baseTest';
import { users, PASSWORD, invalidCredentials } from '../test-data/users';

test.describe('Login Tests', () => {

  test('login with valid credentials', { tag: '@smoke' }, async ({ page, loginPage, inventoryPage }) => {
    await loginPage.open();
    await loginPage.login(users.standard, PASSWORD);
    await expect(page).toHaveURL('/inventory.html');
    await expect(inventoryPage.title).toHaveText('Products');
    await inventoryPage.nav.logout();
  });

  test('login with invalid credentials', async ({ loginPage }) => {
    await loginPage.open();
    await loginPage.login(invalidCredentials.username, invalidCredentials.password);
    await expect(loginPage.errorMessage).toHaveText('Epic sadface: Username and password do not match any user in this service');
  });

  test('login with empty credentials', async ({ loginPage }) => {
    await loginPage.open();
    await loginPage.login('', '');
    await expect(loginPage.errorMessage).toHaveText('Epic sadface: Username is required');
  });

  test('login with a locked out user', async ({ loginPage }) => {
    await loginPage.open();
    await loginPage.login(users.lockedOut, PASSWORD);
    await expect(loginPage.errorMessage).toHaveText('Epic sadface: Sorry, this user has been locked out.');
  });

  test('accessing inventory without logging in redirects to login', async ({ page, loginPage }) => {
    await page.goto('/inventory.html');
    await expect(page).toHaveURL('/');
    await expect(loginPage.errorMessage).toHaveText("Epic sadface: You can only access '/inventory.html' when you are logged in.");
  });

});
