import { test, expect } from '../fixtures/baseTest';
import type { SortOption } from '../pages/inventoryPage';
import { products, productImageKeys, type ProductName } from '../test-data/products';

const alphabetical = Object.values(products).toSorted((a, b) => a.localeCompare(b));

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
      expect(names).toEqual(names.toSorted(compare));
    });
  }

  for (const { option, label, compare } of priceSorts) {
    test(`sorting products by ${label}`, async ({ loggedInPage }) => {
      await loggedInPage.open();
      await loggedInPage.sortBy(option);
      const prices = await loggedInPage.getItemPrices();
      expect(prices).toEqual(prices.toSorted(compare));
    });
  }

  test('adding an item updates the cart badge', { tag: '@smoke' }, async ({ loggedInPage }) => {
    await loggedInPage.open();
    await loggedInPage.addItemToCart(products.backpack);
    await expect(loggedInPage.nav.cartBadge).toHaveText('1');
  });

  test('removing an item clears the cart badge', async ({ loggedInPage }) => {
    await loggedInPage.open();
    await loggedInPage.addItemToCart(products.backpack);
    await loggedInPage.removeItemFromCart(products.backpack);
    await expect(loggedInPage.nav.cartBadge).toBeHidden();
  });

});

/**
 * problem_user is SauceDemo's deliberately broken account. These tests assert how a
 * working store behaves, so each one is marked test.fail() with the bug it hits:
 * if SauceDemo ever fixes a bug, Playwright reports that test as unexpectedly passing.
 * Scenarios come from specs/problem-user.md, section 2.
 */
test.describe('Inventory Tests as problem_user', () => {

  test('each product shows its own image', async ({ problemInventoryPage }) => {
    test.fail(true, 'problem_user bug: all six products show the same placeholder image (sl-404)');
    await problemInventoryPage.open();
    for (const [name, imageKey] of Object.entries(productImageKeys)) {
      const image = problemInventoryPage.productImage(name);
      await expect(image).toHaveAttribute('alt', name);
      await expect.soft(image).toHaveAttribute('src', new RegExp(imageKey));
    }
  });

  const sortLabels: { option: SortOption; label: string }[] = [
    { option: 'za', label: 'Name (Z to A)' },
    { option: 'lohi', label: 'Price (low to high)' },
    { option: 'hilo', label: 'Price (high to low)' },
  ];

  for (const { option, label } of sortLabels) {
    test(`sorting by ${label} reorders the products`, async ({ problemInventoryPage }) => {
      test.fail(true, 'problem_user bug: sorting does nothing and the dropdown stays on "Name (A to Z)"');
      await problemInventoryPage.open();
      await problemInventoryPage.sortBy(option);
      await expect(problemInventoryPage.activeSortOption).toHaveText(label);
    });
  }

  test('sorting by name Z to A and back to A to Z restores alphabetical order', async ({ problemInventoryPage }) => {
    test.fail(true, 'problem_user bug: the Z to A sort never reorders the list');
    await problemInventoryPage.open();
    await problemInventoryPage.sortBy('za');
    await expect(problemInventoryPage.itemNames).toHaveText(alphabetical.toReversed());
    await problemInventoryPage.sortBy('az');
    await expect(problemInventoryPage.itemNames).toHaveText(alphabetical);
  });

  const cartBugs: { product: ProductName; bug: string }[] = [
    { product: products.backpack, bug: 'Remove does nothing on the inventory page' },
    { product: products.bikeLight, bug: 'Remove does nothing on the inventory page' },
    { product: products.boltTShirt, bug: 'Add to cart does nothing' },
    { product: products.fleeceJacket, bug: 'Add to cart does nothing' },
    { product: products.onesie, bug: 'Remove does nothing on the inventory page' },
    { product: products.redTShirt, bug: 'Add to cart does nothing' },
  ];

  for (const { product, bug } of cartBugs) {
    test(`the ${product} can be added to and removed from the cart`, async ({ problemInventoryPage }) => {
      test.fail(true, `problem_user bug: ${bug} for this product`);
      await problemInventoryPage.open();

      await problemInventoryPage.addItemToCart(product);
      await expect(problemInventoryPage.nav.cartBadge).toHaveText('1');
      await expect(problemInventoryPage.removeButton(product)).toBeVisible();

      await problemInventoryPage.removeItemFromCart(product);
      await expect(problemInventoryPage.nav.cartBadge).toBeHidden();
      await expect(problemInventoryPage.addToCartButton(product)).toBeVisible();
    });
  }

  test('the About menu link points to the Sauce Labs website', async ({ problemInventoryPage }) => {
    test.fail(true, 'problem_user bug: the About link points to https://saucelabs.com/error/404');
    await problemInventoryPage.open();
    await problemInventoryPage.nav.openMenu();
    await expect(problemInventoryPage.nav.aboutLink).toHaveAttribute('href', 'https://saucelabs.com/');
  });

});
