import { test, expect } from '../fixtures/baseTest';
import { products } from '../test-data/products';

test.describe('Inventory Tests', () => {

  test('sorting products by price low to high', async ({ loggedInPage }) => {
    await loggedInPage.open();
    await loggedInPage.sortBy('lohi');
    const prices = await loggedInPage.getItemPrices();
    const sorted = [...prices].sort((a, b) => a - b);
    expect(prices).toEqual(sorted);
  });

  test('sorting products by name Z to A', async ({ loggedInPage }) => {
    await loggedInPage.open();
    await loggedInPage.sortBy('za');
    const names = await loggedInPage.getItemNames();
    const sorted = [...names].sort().reverse();
    expect(names).toEqual(sorted);
  });

  test('adding an item updates the cart badge', async ({ loggedInPage }) => {
    await loggedInPage.open();
    await loggedInPage.addItemToCart(products.backpack);
    await expect(loggedInPage.nav.cartBadge).toHaveText('1');
  });

  test('removing an item clears the cart badge', async ({ loggedInPage }) => {
    await loggedInPage.open();
    await loggedInPage.addItemToCart(products.backpack);
    await loggedInPage.removeItemFromCart(products.backpack);
    await expect(loggedInPage.nav.cartBadge).not.toBeVisible();
  });

});
