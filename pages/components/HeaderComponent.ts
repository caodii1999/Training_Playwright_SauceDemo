import { Locator, Page } from '@playwright/test';
import { Locale } from '../../locales';
import { startsWith } from '../../utils/elementUtils';

export class HeaderComponent {
  private readonly menuButton: Locator;
  private readonly cartButton: Locator;
  private readonly cartBadge: Locator;

  constructor(page: Page, text: Locale) {
    this.menuButton = page.getByRole('button', { name: text.header.openMenu });
    this.cartButton = page.getByRole('button', { name: startsWith(text.header.cart) });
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
