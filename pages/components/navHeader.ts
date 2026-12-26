import { type Page, type Locator } from '@playwright/test';

/** The burger-menu + cart header shown on every page once a user is logged in */
export class NavHeader {
  constructor(private readonly page: Page) {}

  get openMenuButton(): Locator {
    return this.page.getByRole('button', { name: 'Open Menu' });
  }

  get closeMenuButton(): Locator {
    return this.page.getByRole('button', { name: 'Close Menu' });
  }

  get logoutButton(): Locator {
    return this.page.getByRole('button', { name: 'Logout' });
  }

  get aboutLink(): Locator {
    return this.page.locator('[data-test="about-sidebar-link"]');
  }

  get cartLink(): Locator {
    return this.page.locator('[data-test="shopping-cart-link"]');
  }

  get cartBadge(): Locator {
    return this.page.locator('[data-test="shopping-cart-badge"]');
  }

  async openMenu(): Promise<void> {
    await this.openMenuButton.click();
  }

  async logout(): Promise<void> {
    await this.openMenu();
    await this.logoutButton.click();
  }

  async goToCart(): Promise<void> {
    await this.cartLink.click();
  }

  async getCartCount(): Promise<number> {
    if (!(await this.cartBadge.isVisible())) return 0;
    return Number(await this.cartBadge.textContent());
  }
}
