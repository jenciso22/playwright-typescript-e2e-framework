import { test, expect } from '../fixtures/baseTest';
import { CartPage } from '../pages/cartPage';
import { CheckoutStepOnePage } from '../pages/checkoutStepOnePage';
import { CheckoutStepTwoPage } from '../pages/checkoutStepTwoPage';
import { CheckoutCompletePage } from '../pages/checkoutCompletePage';
import { users, PASSWORD } from '../test-data/users';
import { products } from '../test-data/products';

test('completes a full purchase journey from login to logout', async ({ page, loginPage, inventoryPage }) => {
  const cartPage = new CartPage(page);
  const checkoutStepOnePage = new CheckoutStepOnePage(page);
  const checkoutStepTwoPage = new CheckoutStepTwoPage(page);
  const checkoutCompletePage = new CheckoutCompletePage(page);

  await loginPage.open();
  await loginPage.login(users.standard, PASSWORD);
  await expect(page).toHaveURL('/inventory.html');

  await inventoryPage.addItemToCart(products.backpack);
  await inventoryPage.goToCart();

  await cartPage.checkout();
  await checkoutStepOnePage.fillInfo('Jane', 'Doe', '54321');
  await checkoutStepOnePage.continue();
  await checkoutStepTwoPage.finish();
  await expect(checkoutCompletePage.completeHeader).toHaveText('Thank you for your order!');

  await checkoutCompletePage.backToProducts();
  await expect(page).toHaveURL('/inventory.html');

  await inventoryPage.nav.logout();
  await expect(loginPage.usernameInput).toBeVisible();
});
