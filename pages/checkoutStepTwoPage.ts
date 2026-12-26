import { type Page } from '@playwright/test';
import { BasePage } from './basePage';
import { NavHeader } from './components/navHeader';
import { parseCurrency } from '../utils/currency';

export class CheckoutStepTwoPage extends BasePage {
  readonly nav = new NavHeader(this.page);
  readonly cartItems = this.page.locator('[data-test="inventory-item"]');
  readonly subtotalLabel = this.page.locator('[data-test="subtotal-label"]');
  readonly taxLabel = this.page.locator('[data-test="tax-label"]');
  readonly totalLabel = this.page.locator('[data-test="total-label"]');
  readonly finishButton = this.page.locator('[data-test="finish"]');
  readonly cancelButton = this.page.locator('[data-test="cancel"]');

  constructor(page: Page) {
    super(page);
  }

  async open(): Promise<void> {
    await this.goto('/checkout-step-two.html');
  }

  async getSubtotal(): Promise<number> {
    return parseCurrency(await this.subtotalLabel.textContent() ?? '');
  }

  async getTax(): Promise<number> {
    return parseCurrency(await this.taxLabel.textContent() ?? '');
  }

  async getTotal(): Promise<number> {
    return parseCurrency(await this.totalLabel.textContent() ?? '');
  }

  async finish(): Promise<void> {
    await this.finishButton.click();
  }

  async cancel(): Promise<void> {
    await this.cancelButton.click();
  }
}
