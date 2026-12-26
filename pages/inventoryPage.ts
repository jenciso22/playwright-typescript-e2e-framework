import { type Page, type Locator } from '@playwright/test';
import { BasePage } from './basePage';
import { NavHeader } from './components/navHeader';
import { parseCurrency } from '../utils/currency';

export type SortOption = 'az' | 'za' | 'lohi' | 'hilo';

export class InventoryPage extends BasePage {
  readonly nav = new NavHeader(this.page);
  readonly title = this.page.locator('[data-test="title"]');
  readonly sortDropdown = this.page.locator('[data-test="product-sort-container"]');
  readonly inventoryItems = this.page.locator('[data-test="inventory-item"]');

  constructor(page: Page) {
    super(page);
  }

  async open(): Promise<void> {
    await this.goto('/inventory.html');
  }

  private addToCartButton(itemName: string): Locator {
    const slug = this.toSlug(itemName);
    return this.page.locator(`[data-test="add-to-cart-${slug}"]`);
  }

  private removeButton(itemName: string): Locator {
    const slug = this.toSlug(itemName);
    return this.page.locator(`[data-test="remove-${slug}"]`);
  }

  private toSlug(itemName: string): string {
    return itemName.toLowerCase().replace(/\s+/g, '-');
  }

  async addItemToCart(itemName: string): Promise<void> {
    await this.addToCartButton(itemName).click();
  }

  async removeItemFromCart(itemName: string): Promise<void> {
    await this.removeButton(itemName).click();
  }

  async sortBy(option: SortOption): Promise<void> {
    const valueMap: Record<SortOption, string> = {
      az: 'az',
      za: 'za',
      lohi: 'lohi',
      hilo: 'hilo',
    };
    await this.sortDropdown.selectOption(valueMap[option]);
  }

  async getItemNames(): Promise<string[]> {
    return this.inventoryItems.locator('[data-test="inventory-item-name"]').allTextContents();
  }

  async getItemPrices(): Promise<number[]> {
    const prices = await this.inventoryItems.locator('[data-test="inventory-item-price"]').allTextContents();
    return prices.map(parseCurrency);
  }

  async goToCart(): Promise<void> {
    await this.nav.goToCart();
  }
}
