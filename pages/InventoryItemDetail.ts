import { Locator, Page } from '@playwright/test';
import { Product } from '../models/Product';
import { getNames, getPrices } from '../utils/elementUtils';

export class InventoryItemDetail {
  private readonly names: Locator;
  private readonly prices: Locator;

  constructor(page: Page) {
    this.names = page.getByTestId('inventory-item-name');
    this.prices = page.getByTestId('inventory-item-price');
  }

  async getNames(): Promise<string[]> {
    return getNames(this.names);
  }

  async getPrices(): Promise<number[]> {
    return getPrices(this.prices);
  }

  async getProducts(): Promise<Product[]> {
    const names = await this.getNames();
    const prices = await this.getPrices();
    return names.map((name, index) => new Product(name, prices[index]));
  }
}
