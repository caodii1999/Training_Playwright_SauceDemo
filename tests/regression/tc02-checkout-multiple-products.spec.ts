import { test, expect } from '../../fixtures';

test('TC02 - đặt hàng nhiều sản phẩm sau khi xoá 1 sản phẩm ở giỏ', async ({
  inventoryPage,
  inventoryItemDetail,
  cartPage,
  checkoutInformationPage,
  checkoutOverviewPage,
  checkoutCompletePage,
  checkoutInfo,
  successMessages,
}) => {
  const quantity = 3;

  await inventoryPage.goto();
  await inventoryPage.waitForPageDisplayed();

  const addedProducts = (await inventoryItemDetail.getProducts()).slice(0, quantity);
  const [removedProduct, ...expectedProducts] = addedProducts;
  const expectedItemTotal = expectedProducts.reduce((sum, product) => sum + product.price, 0);

  await test.step(`Thêm ${quantity} sản phẩm vào giỏ`, async () => {
    await inventoryPage.addMultipleProducts(quantity);

    await expect.poll(() => inventoryPage.header.getCartBadgeCount()).toBe(quantity);
  });

  await test.step('Xoá 1 sản phẩm ở giỏ', async () => {
    await inventoryPage.header.goToCart();
    await cartPage.waitForPageDisplayed();
    await cartPage.removeFromCart(removedProduct);

    await expect.poll(() => inventoryItemDetail.getProducts()).toEqual(expectedProducts);
    await expect.poll(() => cartPage.header.getCartBadgeCount()).toBe(quantity - 1);
  });

  await test.step('Điền thông tin nhận hàng', async () => {
    await cartPage.checkout();
    await checkoutInformationPage.fillInformation(checkoutInfo.valid);
    await checkoutInformationPage.continueToOverview();
  });

  await test.step('Kiểm tra tổng tiền', async () => {
    await checkoutOverviewPage.waitForPageDisplayed();

    expect(await inventoryItemDetail.getProducts()).toEqual(expectedProducts);
    const itemTotal = await checkoutOverviewPage.getItemTotal();
    const tax = await checkoutOverviewPage.getTax();
    expect(itemTotal).toBeCloseTo(expectedItemTotal, 2);
    expect(await checkoutOverviewPage.getTotal()).toBeCloseTo(itemTotal + tax, 2);
  });

  await test.step('Hoàn tất đơn hàng', async () => {
    await checkoutOverviewPage.finish();

    expect(await checkoutCompletePage.getConfirmationMessage()).toBe(
      successMessages.checkout.orderCompleted.text,
    );
    await expect.poll(() => checkoutCompletePage.header.getCartBadgeCount()).toBe(0);
  });
});
