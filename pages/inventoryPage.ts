import { type Page, type Locator } from '@playwright/test';
import { BasePage } from './basePage';
import { NavHeader } from './components/navHeader';
import { parseCurrency } from '../utils/currency';
import { toSlug } from '../utils/slug';

export type SortOption = 'az' | 'za' | 'lohi' | 'hilo';

export class InventoryPage extends BasePage {
  readonly nav = new NavHeader(this.page);
  readonly title = this.page.locator('[data-test="title"]');
  readonly sortDropdown = this.page.locator('[data-test="product-sort-container"]');
  readonly inventoryItems = this.page.locator('[data-test="inventory-item"]');
  /** The label of the currently selected sort option, e.g. "Name (A to Z)" */
  readonly itemNames = this.inventoryItems.locator('[data-test="inventory-item-name"]');
  readonly activeSortOption = this.page.locator('[data-test="active-option"]');

  constructor(page: Page) {
    super(page);
  }

  async open(): Promise<void> {
    await this.goto('/inventory.html');
  }

  addToCartButton(itemName: string): Locator {
    return this.page.locator(`[data-test="add-to-cart-${toSlug(itemName)}"]`);
  }

  removeButton(itemName: string): Locator {
    return this.page.locator(`[data-test="remove-${toSlug(itemName)}"]`);
  }

  productImage(itemName: string): Locator {
    return this.page.locator(`[data-test="inventory-item-${toSlug(itemName)}-img"]`);
  }

  async addItemToCart(itemName: string): Promise<void> {
    await this.addToCartButton(itemName).click();
  }

  async removeItemFromCart(itemName: string): Promise<void> {
    await this.removeButton(itemName).click();
  }

  async sortBy(option: SortOption): Promise<void> {
    await this.sortDropdown.selectOption(option);
  }

  async getItemNames(): Promise<string[]> {
    return this.itemNames.allTextContents();
  }

  async getItemPrices(): Promise<number[]> {
    const prices = await this.inventoryItems.locator('[data-test="inventory-item-price"]').allTextContents();
    return prices.map(parseCurrency);
  }

  async goToCart(): Promise<void> {
    await this.nav.goToCart();
  }
}
