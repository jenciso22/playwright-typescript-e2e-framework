import { test, expect } from '../fixtures/baseTest';
import { products } from '../test-data/products';

test.describe('Cart Tests', () => {

  test('items added from inventory appear in the cart', { tag: '@smoke' }, async ({ loggedInPage, cartPage }) => {
    await loggedInPage.open();
    await loggedInPage.addItemToCart(products.backpack);
    await loggedInPage.addItemToCart(products.bikeLight);
    await loggedInPage.goToCart();
    await expect(cartPage.cartItems).toHaveCount(2);
    expect(await cartPage.getItemNames()).toEqual(
      expect.arrayContaining([products.backpack, products.bikeLight])
    );
  });

  test('removing an item from the cart', async ({ loggedInPage, cartPage }) => {
    await loggedInPage.open();
    await loggedInPage.addItemToCart(products.backpack);
    await loggedInPage.goToCart();
    await cartPage.removeItem(products.backpack);
    await expect(cartPage.cartItems).toHaveCount(0);
  });

  test('continue shopping returns to the inventory page', async ({ authenticatedPage, loggedInPage, cartPage }) => {
    await loggedInPage.open();
    await loggedInPage.goToCart();
    await cartPage.continueShopping();
    await expect(authenticatedPage).toHaveURL('/inventory.html');
  });

});
