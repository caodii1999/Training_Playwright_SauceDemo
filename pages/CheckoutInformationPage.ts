import { Locator, Page } from '@playwright/test';
import { Locale } from '../locales';
import { CheckoutInfo } from '../models/CheckoutInfo';
import { BasePage } from './BasePage';
import { HeaderComponent } from './components/HeaderComponent';

export class CheckoutInformationPage extends BasePage {
  protected readonly path = '/checkout-step-one.html';
  protected readonly pageIdentifier: Locator;

  readonly header: HeaderComponent;
  private readonly title: Locator;
  private readonly firstNameInput: Locator;
  private readonly lastNameInput: Locator;
  private readonly postalCodeInput: Locator;
  private readonly continueButton: Locator;
  private readonly cancelButton: Locator;
  private readonly errorMessage: Locator;
  private readonly dismissErrorButton: Locator;

  constructor(page: Page, text: Locale) {
    super(page);
    this.header = new HeaderComponent(page, text);
    this.title = page.getByText(text.checkoutInformation.title, { exact: true });
    this.firstNameInput = page.getByRole('textbox', { name: text.checkoutInformation.firstName });
    this.lastNameInput = page.getByRole('textbox', { name: text.checkoutInformation.lastName });
    this.postalCodeInput = page.getByRole('textbox', { name: text.checkoutInformation.postalCode });
    this.continueButton = page.getByRole('button', { name: text.checkoutInformation.continue });
    this.cancelButton = page.getByRole('button', { name: text.common.cancel });
    this.errorMessage = page.getByRole('alert');
    this.dismissErrorButton = page.getByRole('button', { name: text.common.dismissError });
    this.pageIdentifier = this.title;
  }

  async fillInformation(info: CheckoutInfo): Promise<void> {
    // WebKit đôi khi làm mất giá trị của ô đầu tiên nếu fill ngay khi vừa chuyển trang.
    await this.firstNameInput.click();
    await this.firstNameInput.fill(info.firstName);
    await this.lastNameInput.fill(info.lastName);
    await this.postalCodeInput.fill(info.postalCode);
  }

  async continueToOverview(): Promise<void> {
    await this.continueButton.click();
  }

  async cancel(): Promise<void> {
    await this.cancelButton.click();
  }

  async getErrorMessage(): Promise<string> {
    return (await this.errorMessage.textContent()) ?? '';
  }

  async isErrorDisplayed(): Promise<boolean> {
    return this.errorMessage.isVisible();
  }

  async dismissError(): Promise<void> {
    await this.dismissErrorButton.click();
  }
}
