import { Locator, Page } from '@playwright/test';
import { Locale } from '../locales';
import { User } from '../models/User';
import { BasePage } from './BasePage';

export class LoginPage extends BasePage {
  protected readonly path = '/';
  protected readonly pageIdentifier: Locator;

  private readonly usernameInput: Locator;
  private readonly passwordInput: Locator;
  private readonly loginButton: Locator;
  private readonly errorMessage: Locator;
  private readonly dismissErrorButton: Locator;

  constructor(page: Page, text: Locale) {
    super(page);
    this.usernameInput = page.getByRole('textbox', { name: text.login.username });
    this.passwordInput = page.getByRole('textbox', { name: text.login.password });
    this.loginButton = page.getByRole('button', { name: text.login.login });
    this.errorMessage = page.getByRole('alert');
    this.dismissErrorButton = page.getByRole('button', { name: text.common.dismissError });
    this.pageIdentifier = this.loginButton;
  }

  async login(user: User): Promise<void> {
    await this.usernameInput.fill(user.username);
    await this.passwordInput.fill(user.password);
    await this.loginButton.click();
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
