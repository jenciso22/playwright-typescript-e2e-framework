import { type Page } from '@playwright/test';
import { BasePage } from './basePage';
import { NavHeader } from './components/navHeader';

export class CheckoutCompletePage extends BasePage {
  readonly nav = new NavHeader(this.page);
  readonly completeHeader = this.page.locator('[data-test="complete-header"]');
  readonly backToProductsButton = this.page.locator('[data-test="back-to-products"]');

  constructor(page: Page) {
    super(page);
  }

  async open(): Promise<void> {
    await this.goto('/checkout-complete.html');
  }

  async backToProducts(): Promise<void> {
    await this.backToProductsButton.click();
  }
}
