import { test as base, type Page } from '@playwright/test';
import { LoginPage } from '../pages/loginPage';
import { InventoryPage } from '../pages/inventoryPage';
import { CartPage } from '../pages/cartPage';
import { CheckoutStepOnePage } from '../pages/checkoutStepOnePage';
import { CheckoutStepTwoPage } from '../pages/checkoutStepTwoPage';
import { CheckoutCompletePage } from '../pages/checkoutCompletePage';
import { STORAGE_STATE_PATH, PROBLEM_USER_STORAGE_STATE_PATH } from '../config/auth';

type Fixtures = {
  loginPage: LoginPage;
  inventoryPage: InventoryPage;
  cartPage: CartPage;
  checkoutStepOnePage: CheckoutStepOnePage;
  checkoutStepTwoPage: CheckoutStepTwoPage;
  checkoutCompletePage: CheckoutCompletePage;
  /** Page from a browser context already logged in as standard_user, shared by every *Page fixture below */
  authenticatedPage: Page;
  /** Inventory page for a session that's already logged in as standard_user */
  loggedInPage: InventoryPage;
  /** Page from a browser context already logged in as problem_user (the deliberately broken account) */
  problemUserPage: Page;
  /** Inventory page for a session that's already logged in as problem_user */
  problemInventoryPage: InventoryPage;
};

export const test = base.extend<Fixtures>({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },

  inventoryPage: async ({ page }, use) => {
    await use(new InventoryPage(page));
  },

  authenticatedPage: async ({ browser }, use) => {
    const context = await browser.newContext({ storageState: STORAGE_STATE_PATH });
    const page = await context.newPage();
    await use(page);
    await context.close();
  },

  cartPage: async ({ authenticatedPage }, use) => {
    await use(new CartPage(authenticatedPage));
  },

  checkoutStepOnePage: async ({ authenticatedPage }, use) => {
    await use(new CheckoutStepOnePage(authenticatedPage));
  },

  checkoutStepTwoPage: async ({ authenticatedPage }, use) => {
    await use(new CheckoutStepTwoPage(authenticatedPage));
  },

  checkoutCompletePage: async ({ authenticatedPage }, use) => {
    await use(new CheckoutCompletePage(authenticatedPage));
  },

  loggedInPage: async ({ authenticatedPage }, use) => {
    await use(new InventoryPage(authenticatedPage));
  },

  problemUserPage: async ({ browser }, use) => {
    const context = await browser.newContext({ storageState: PROBLEM_USER_STORAGE_STATE_PATH });
    const page = await context.newPage();
    await use(page);
    await context.close();
  },

  problemInventoryPage: async ({ problemUserPage }, use) => {
    await use(new InventoryPage(problemUserPage));
  },
});

export { expect } from '@playwright/test';
