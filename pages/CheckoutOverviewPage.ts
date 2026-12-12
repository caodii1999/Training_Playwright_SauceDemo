import { Locator, Page } from '@playwright/test';
import { Locale } from '../locales';
import { Product } from '../models/Product';
import { getQuantity, parsePrice, startsWith } from '../utils/elementUtils';
import { BasePage } from './BasePage';
import { HeaderComponent } from './components/HeaderComponent';

export class CheckoutOverviewPage extends BasePage {
  protected readonly path = '/checkout-step-two.html';
  protected readonly pageIdentifier: Locator;

  readonly header: HeaderComponent;
  private readonly title: Locator;
  private readonly itemQuantity: (product: Product) => Locator;
  private readonly itemTotal: Locator;
  private readonly tax: Locator;
  private readonly total: Locator;
  private readonly finishButton: Locator;
  private readonly cancelButton: Locator;

  constructor(page: Page, text: Locale) {
    super(page);
    this.header = new HeaderComponent(page, text);
    this.title = page.getByText(text.checkoutOverview.title, { exact: true });
    this.itemQuantity = (product) =>
      page
        .getByTestId('inventory-item')
        .filter({ has: page.getByText(product.name, { exact: true }) })
        .getByTestId('item-quantity');
    this.itemTotal = page.getByText(startsWith(text.checkoutOverview.itemTotal));
    this.tax = page.getByText(startsWith(text.checkoutOverview.tax));
    this.total = page.getByText(startsWith(text.checkoutOverview.total));
    this.finishButton = page.getByRole('button', { name: text.checkoutOverview.finish });
    this.cancelButton = page.getByRole('button', { name: text.common.cancel });
    this.pageIdentifier = this.title;
  }

  async getProductQuantity(product: Product): Promise<number> {
    return getQuantity(this.itemQuantity(product));
  }

  async getItemTotal(): Promise<number> {
    return this.readAmount(this.itemTotal);
  }

  async getTax(): Promise<number> {
    return this.readAmount(this.tax);
  }

  async getTotal(): Promise<number> {
    return this.readAmount(this.total);
  }

  async finish(): Promise<void> {
    await this.finishButton.click();
  }

  async cancel(): Promise<void> {
    await this.cancelButton.click();
  }

  private async readAmount(locator: Locator): Promise<number> {
    return parsePrice((await locator.textContent()) ?? '');
  }
}
