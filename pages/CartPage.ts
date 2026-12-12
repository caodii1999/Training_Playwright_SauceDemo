import { Locator, Page } from '@playwright/test';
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

  constructor(page: Page) {
    super(page);
    this.header = new HeaderComponent(page);
    this.title = page.getByText('Your Cart', { exact: true });
    this.continueShoppingButton = page.getByRole('button', { name: 'Continue Shopping' });
    this.checkoutButton = page.getByRole('button', { name: 'Checkout' });
    this.item = (product) =>
      page
        .getByTestId('inventory-item')
        .filter({ has: page.getByText(product.name, { exact: true }) });
    this.itemQuantity = (product) => this.item(product).getByTestId('item-quantity');
    this.removeButton = (product) =>
      this.item(product).getByRole('button', { name: 'Remove' });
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
