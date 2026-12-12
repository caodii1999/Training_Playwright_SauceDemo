import { Locator, Page } from '@playwright/test';
import { Product } from '../models/Product';
import { SortOption } from '../models/SortOption';
import { clickRemoveButton, parsePrice } from '../utils/elementUtils';
import { BasePage } from './BasePage';
import { HeaderComponent } from './components/HeaderComponent';

export class InventoryPage extends BasePage {
  protected readonly path = '/inventory.html';
  protected readonly pageIdentifier: Locator;

  readonly header: HeaderComponent;
  private readonly title: Locator;
  private readonly sortDropdown: Locator;
  private readonly item: (product: Product) => Locator;
  private readonly itemName: (product: Product) => Locator;
  private readonly itemPrice: (product: Product) => Locator;
  private readonly addToCartButton: (product: Product) => Locator;
  private readonly addToCartButtonAt: (index: number) => Locator;
  private readonly removeButton: (product: Product) => Locator;

  constructor(page: Page) {
    super(page);
    this.header = new HeaderComponent(page);
    this.title = page.getByText('Products', { exact: true });
    this.sortDropdown = page.getByRole('combobox', { name: 'Sort products' });
    this.item = (product) =>
      page
        .getByTestId('inventory-item')
        .filter({ has: page.getByText(product.name, { exact: true }) });
    this.itemName = (product) => this.item(product).getByTestId('inventory-item-name');
    this.itemPrice = (product) => this.item(product).getByTestId('inventory-item-price');
    this.addToCartButton = (product) =>
      this.item(product).getByRole('button', { name: 'Add to cart' });
    this.addToCartButtonAt = (index) =>
      page.getByTestId('inventory-item').nth(index).getByRole('button', { name: 'Add to cart' });
    this.removeButton = (product) =>
      this.item(product).getByRole('button', { name: 'Remove' });
    this.pageIdentifier = this.title;
  }

  async getProductInfo(product: Product): Promise<Product> {
    const name = (await this.itemName(product).textContent()) ?? '';
    const price = (await this.itemPrice(product).textContent()) ?? '';
    return new Product(name, parsePrice(price));
  }

  async addToCart(product: Product): Promise<void> {
    await this.addToCartButton(product).click();
  }

  async addMultipleProducts(quantity: number): Promise<void> {
    for (let index = 0; index < quantity; index++) {
      await this.addToCartButtonAt(index).click();
    }
  }

  async removeFromCart(product: Product): Promise<void> {
    await clickRemoveButton(this.removeButton(product));
  }

  async isInCart(product: Product): Promise<boolean> {
    return this.removeButton(product).isVisible();
  }

  async sortBy(option: SortOption): Promise<void> {
    await this.sortDropdown.selectOption({ label: option.label });
  }
}
