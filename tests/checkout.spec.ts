import { test, expect } from '../fixtures/baseTest';
import { products } from '../test-data/products';
import { customers } from '../test-data/customers';

test.describe('Checkout Tests', () => {

  test.beforeEach(async ({ loggedInPage, cartPage }) => {
    await loggedInPage.open();
    await loggedInPage.addItemToCart(products.backpack);
    await loggedInPage.goToCart();
    await cartPage.checkout();
  });

  test('completes checkout with valid information', { tag: '@smoke' }, async ({
    authenticatedPage,
    checkoutStepOnePage,
    checkoutStepTwoPage,
    checkoutCompletePage,
  }) => {
    await checkoutStepOnePage.fillInfo(customers.default);
    await checkoutStepOnePage.continue();

    const subtotal = await checkoutStepTwoPage.getSubtotal();
    const tax = await checkoutStepTwoPage.getTax();
    const total = await checkoutStepTwoPage.getTotal();
    expect(total).toBeCloseTo(subtotal + tax, 2);

    await checkoutStepTwoPage.finish();
    await expect(checkoutCompletePage.completeHeader).toHaveText('Thank you for your order!');

    await checkoutCompletePage.backToProducts();
    await expect(authenticatedPage).toHaveURL('/inventory.html');
  });

  test('shows an error when required checkout info is missing', async ({ checkoutStepOnePage }) => {
    await checkoutStepOnePage.continue();
    await expect(checkoutStepOnePage.errorMessage).toHaveText('Error: First Name is required');
  });

  test('cancel on checkout step one returns to the cart', async ({ authenticatedPage, checkoutStepOnePage }) => {
    await checkoutStepOnePage.cancel();
    await expect(authenticatedPage).toHaveURL('/cart.html');
  });

  test('cancel on checkout step two returns to the inventory', async ({
    authenticatedPage,
    checkoutStepOnePage,
    checkoutStepTwoPage,
  }) => {
    await checkoutStepOnePage.fillInfo(customers.default);
    await checkoutStepOnePage.continue();
    await checkoutStepTwoPage.cancel();
    await expect(authenticatedPage).toHaveURL('/inventory.html');
  });

});
