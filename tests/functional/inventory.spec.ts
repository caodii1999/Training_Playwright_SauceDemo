import { test, expect } from '../../fixtures';

test.describe('Inventory', () => {
  test.beforeEach(async ({ inventoryPage }) => {
    await inventoryPage.goto();
    await inventoryPage.waitForPageDisplayed();
  });

  test('hiển thị đủ sản phẩm, đúng tên và giá', async ({ inventoryItemDetail, products }) => {
    expect(await inventoryItemDetail.getProducts()).toEqual(Object.values(products));
  });

  test('xoá sản phẩm khỏi giỏ', async ({ inventoryPage, products }) => {
    await inventoryPage.addToCart(products.backpack);
    await inventoryPage.removeFromCart(products.backpack);

    await expect.poll(() => inventoryPage.isInCart(products.backpack)).toBe(false);
    await expect.poll(() => inventoryPage.header.getCartBadgeCount()).toBe(0);
  });

  test('sắp xếp tên A → Z', async ({ inventoryPage, inventoryItemDetail, products, sortOptions }) => {
    const expectedNames = Object.values(products).map((product) => product.name).sort();

    // A → Z là thứ tự mặc định nên đổi sang Z → A trước.
    await inventoryPage.sortBy(sortOptions.nameDesc);
    await inventoryPage.sortBy(sortOptions.nameAsc);

    await expect.poll(() => inventoryItemDetail.getNames()).toEqual(expectedNames);
  });

  test('sắp xếp tên Z → A', async ({ inventoryPage, inventoryItemDetail, products, sortOptions }) => {
    const expectedNames = Object.values(products).map((product) => product.name).sort().reverse();

    await inventoryPage.sortBy(sortOptions.nameDesc);

    await expect.poll(() => inventoryItemDetail.getNames()).toEqual(expectedNames);
  });

  test('sắp xếp giá thấp → cao', async ({ inventoryPage, inventoryItemDetail, products, sortOptions }) => {
    const expectedPrices = Object.values(products).map((product) => product.price).sort((a, b) => a - b);

    await inventoryPage.sortBy(sortOptions.priceAsc);

    await expect.poll(() => inventoryItemDetail.getPrices()).toEqual(expectedPrices);
  });

  test('sắp xếp giá cao → thấp', async ({ inventoryPage, inventoryItemDetail, products, sortOptions }) => {
    const expectedPrices = Object.values(products).map((product) => product.price).sort((a, b) => b - a);

    await inventoryPage.sortBy(sortOptions.priceDesc);

    await expect.poll(() => inventoryItemDetail.getPrices()).toEqual(expectedPrices);
  });
});
