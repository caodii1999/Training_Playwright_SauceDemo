import { Locator, Page } from '@playwright/test';

export abstract class BasePage {
  protected abstract readonly path: string;
  protected abstract readonly pageIdentifier: Locator;

  constructor(protected readonly page: Page) {}

  async goto(): Promise<void> {
    await this.page.goto(this.path);
  }

  async waitForPageDisplayed(timeout = 5000): Promise<void> {
    await this.page.waitForURL((url) => url.pathname === this.path, { timeout });
    await this.pageIdentifier.waitFor({ state: 'visible', timeout });
  }

  async isPageDisplayed(timeout = 5000): Promise<boolean> {
    try {
      await this.waitForPageDisplayed(timeout);
      return true;
    } catch {
      return false;
    }
  }

  getUrl(): string {
    return this.page.url();
  }
}
