import { test, expect } from '../../fixtures';

test.describe('Checkout overview', () => {
  test('Cancel quay về Inventory', async ({ checkoutOverviewPage, inventoryPage }) => {
    await checkoutOverviewPage.goto();
    await checkoutOverviewPage.cancel();

    expect(await inventoryPage.isPageDisplayed()).toBe(true);
  });
});
