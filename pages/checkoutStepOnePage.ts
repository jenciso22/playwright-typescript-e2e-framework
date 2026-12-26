import { type Page } from '@playwright/test';
import { BasePage } from './basePage';
import { NavHeader } from './components/navHeader';
import type { Customer } from '../test-data/customers';

export class CheckoutStepOnePage extends BasePage {
  readonly nav = new NavHeader(this.page);
  readonly firstNameInput = this.page.locator('[data-test="firstName"]');
  readonly lastNameInput = this.page.locator('[data-test="lastName"]');
  readonly postalCodeInput = this.page.locator('[data-test="postalCode"]');
  readonly continueButton = this.page.locator('[data-test="continue"]');
  readonly cancelButton = this.page.locator('[data-test="cancel"]');

  constructor(page: Page) {
    super(page);
  }

  async open(): Promise<void> {
    await this.goto('/checkout-step-one.html');
  }

  async fillInfo({ firstName, lastName, postalCode }: Customer): Promise<void> {
    await this.firstNameInput.fill(firstName);
    await this.lastNameInput.fill(lastName);
    await this.postalCodeInput.fill(postalCode);
  }

  async continue(): Promise<void> {
    await this.continueButton.click();
  }

  async cancel(): Promise<void> {
    await this.cancelButton.click();
  }
}
