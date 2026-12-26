import type { Page, Locator } from '@playwright/test';

export class BasePage {
  constructor(protected readonly page: Page) {}

  /** Navigate relative to baseURL, e.g. goto('/inventory.html') */
  async goto(path: string = '/'): Promise<void> {
    await this.page.goto(path);
  }

  /** Sauce Demo's error banner uses the same data-test on every page it appears */
  get errorMessage(): Locator {
    return this.page.locator('[data-test="error"]');
  }
}