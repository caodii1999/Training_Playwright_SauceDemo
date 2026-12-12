import { Locator } from '@playwright/test';

export async function clickRemoveButton(removeButton: Locator): Promise<void> {
  await removeButton.click();
}

export async function getNames(names: Locator): Promise<string[]> {
  return names.allTextContents();
}

export async function getPrices(prices: Locator): Promise<number[]> {
  return (await prices.allTextContents()).map(parsePrice);
}

export async function getQuantity(quantity: Locator): Promise<number> {
  return Number(await quantity.textContent());
}

export function parsePrice(text: string): number {
  return Number(text.split('$')[1]);
}

export function startsWith(text: string): RegExp {
  return new RegExp(`^${text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}`);
}
