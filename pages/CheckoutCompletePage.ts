import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';
import { HeaderComponent } from './components/HeaderComponent';

export class CheckoutCompletePage extends BasePage {
  protected readonly path = '/checkout-complete.html';
  protected readonly pageIdentifier: Locator;

  readonly header: HeaderComponent;
  private readonly title: Locator;
  private readonly confirmationMessage: Locator;
  private readonly backHomeButton: Locator;

  constructor(page: Page) {
    super(page);
    this.header = new HeaderComponent(page);
    this.title = page.getByText('Checkout: Complete!', { exact: true });
    this.confirmationMessage = page.getByRole('heading', { level: 2 });
    this.backHomeButton = page.getByRole('button', { name: 'Back Home' });
    this.pageIdentifier = this.title;
  }

  async getConfirmationMessage(): Promise<string> {
    return (await this.confirmationMessage.textContent()) ?? '';
  }

  async backToProducts(): Promise<void> {
    await this.backHomeButton.click();
  }
}
