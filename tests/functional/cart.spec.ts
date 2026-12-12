import { test, expect } from '../../fixtures';

test.describe('Cart', () => {
  test('Continue Shopping quay về Inventory', async ({ cartPage, inventoryPage }) => {
    await cartPage.goto();
    await cartPage.continueShopping();

    expect(await inventoryPage.isPageDisplayed()).toBe(true);
  });
});
