import { test, expect } from '../../fixtures';

test.describe('Checkout complete', () => {
  test('Back Home quay về Inventory', async ({ checkoutCompletePage, inventoryPage }) => {
    await checkoutCompletePage.goto();
    await checkoutCompletePage.backToProducts();

    expect(await inventoryPage.isPageDisplayed()).toBe(true);
  });
});
