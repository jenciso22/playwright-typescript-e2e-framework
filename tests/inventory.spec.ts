import { test, expect } from '../fixtures/baseTest';
import type { SortOption } from '../pages/inventoryPage';
import { products } from '../test-data/products';

const nameSorts: { option: SortOption; label: string; compare: (a: string, b: string) => number }[] = [
  { option: 'az', label: 'name A to Z', compare: (a, b) => a.localeCompare(b) },
  { option: 'za', label: 'name Z to A', compare: (a, b) => b.localeCompare(a) },
];

const priceSorts: { option: SortOption; label: string; compare: (a: number, b: number) => number }[] = [
  { option: 'lohi', label: 'price low to high', compare: (a, b) => a - b },
  { option: 'hilo', label: 'price high to low', compare: (a, b) => b - a },
];

test.describe('Inventory Tests', () => {

  for (const { option, label, compare } of nameSorts) {
    test(`sorting products by ${label}`, async ({ loggedInPage }) => {
      await loggedInPage.open();
      await loggedInPage.sortBy(option);
      const names = await loggedInPage.getItemNames();
      expect(names).toEqual([...names].sort(compare));
    });
  }

  for (const { option, label, compare } of priceSorts) {
    test(`sorting products by ${label}`, async ({ loggedInPage }) => {
      await loggedInPage.open();
      await loggedInPage.sortBy(option);
      const prices = await loggedInPage.getItemPrices();
      expect(prices).toEqual([...prices].sort(compare));
    });
  }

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
