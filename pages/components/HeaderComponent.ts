import { Locator, Page } from '@playwright/test';

export class HeaderComponent {
  private readonly menuButton: Locator;
  private readonly cartButton: Locator;
  private readonly cartBadge: Locator;

  constructor(private readonly page: Page) {
    this.menuButton = page.getByRole('button', { name: 'Open Menu' });
    this.cartButton = page.getByRole('button', { name: /^Cart/ });
    this.cartBadge = page.getByTestId('shopping-cart-badge');
  }

  async openMenu(): Promise<void> {
    await this.menuButton.click();
  }

  async goToCart(): Promise<void> {
    await this.cartButton.click();
  }

  async getCartBadgeCount(): Promise<number> {
    if (!(await this.cartBadge.isVisible())) {
      return 0;
    }
    return Number(await this.cartBadge.textContent());
  }
}
