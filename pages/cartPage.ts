import { type Page, type Locator } from '@playwright/test';
import { BasePage } from './basePage';
import { NavHeader } from './components/navHeader';

export class CartPage extends BasePage {
  readonly nav = new NavHeader(this.page);
  readonly title = this.page.locator('[data-test="title"]');
  readonly cartItems = this.page.locator('[data-test="inventory-item"]');
  readonly checkoutButton = this.page.locator('[data-test="checkout"]');
  readonly continueShoppingButton = this.page.locator('[data-test="continue-shopping"]');

  constructor(page: Page) {
    super(page);
  }

  async open(): Promise<void> {
    await this.goto('/cart.html');
  }

  private removeButton(itemName: string): Locator {
    const slug = itemName.toLowerCase().replace(/\s+/g, '-');
    return this.page.locator(`[data-test="remove-${slug}"]`);
  }

  async removeItem(itemName: string): Promise<void> {
    await this.removeButton(itemName).click();
  }

  async getItemNames(): Promise<string[]> {
    return this.cartItems.locator('[data-test="inventory-item-name"]').allTextContents();
  }

  async getItemCount(): Promise<number> {
    return this.cartItems.count();
  }

  async checkout(): Promise<void> {
    await this.checkoutButton.click();
  }

  async continueShopping(): Promise<void> {
    await this.continueShoppingButton.click();
  }
}
