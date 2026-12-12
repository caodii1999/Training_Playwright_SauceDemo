import { Locator, Page } from '@playwright/test';
import { Locale } from '../locales';
import { Product } from '../models/Product';
import { clickRemoveButton, getQuantity } from '../utils/elementUtils';
import { BasePage } from './BasePage';
import { HeaderComponent } from './components/HeaderComponent';

export class CartPage extends BasePage {
  protected readonly path = '/cart.html';
  protected readonly pageIdentifier: Locator;

  readonly header: HeaderComponent;
  private readonly title: Locator;
  private readonly continueShoppingButton: Locator;
  private readonly checkoutButton: Locator;
  private readonly item: (product: Product) => Locator;
  private readonly itemQuantity: (product: Product) => Locator;
  private readonly removeButton: (product: Product) => Locator;

  constructor(page: Page, text: Locale) {
    super(page);
    this.header = new HeaderComponent(page, text);
    this.title = page.getByText(text.cart.title, { exact: true });
    this.continueShoppingButton = page.getByRole('button', { name: text.cart.continueShopping });
    this.checkoutButton = page.getByRole('button', { name: text.cart.checkout });
    this.item = (product) =>
      page
        .getByTestId('inventory-item')
        .filter({ has: page.getByText(product.name, { exact: true }) });
    this.itemQuantity = (product) => this.item(product).getByTestId('item-quantity');
    this.removeButton = (product) =>
      this.item(product).getByRole('button', { name: text.common.remove });
    this.pageIdentifier = this.title;
  }

  async getProductQuantity(product: Product): Promise<number> {
    return getQuantity(this.itemQuantity(product));
  }

  async removeFromCart(product: Product): Promise<void> {
    await clickRemoveButton(this.removeButton(product));
  }

  async continueShopping(): Promise<void> {
    await this.continueShoppingButton.click();
  }

  async checkout(): Promise<void> {
    await this.checkoutButton.click();
  }
}
