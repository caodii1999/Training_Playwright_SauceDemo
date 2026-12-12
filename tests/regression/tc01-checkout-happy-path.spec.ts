import { test, expect } from '../../fixtures';

// TC01 tự đăng nhập nên không dùng trạng thái đăng nhập sẵn từ setup project.
test.use({ storageState: { cookies: [], origins: [] } });

test('TC01 - đặt hàng thành công với 1 sản phẩm', async ({
  loginPage,
  inventoryPage,
  inventoryItemDetail,
  cartPage,
  checkoutInformationPage,
  checkoutOverviewPage,
  checkoutCompletePage,
  userTypes,
  products,
  checkoutInfo,
  successMessages,
}) => {
  const product = products.backpack;
  const quantity = 1;

  await test.step('Đăng nhập', async () => {
    await loginPage.goto();
    await loginPage.login(userTypes.standard);
    await inventoryPage.waitForPageDisplayed();
  });

  const expectedProduct = await inventoryPage.getProductInfo(product);

  await test.step('Thêm sản phẩm vào giỏ', async () => {
    await inventoryPage.addToCart(product);

    await expect.poll(() => inventoryPage.isInCart(product)).toBe(true);
    await expect.poll(() => inventoryPage.header.getCartBadgeCount()).toBe(quantity);
  });

  await test.step('Kiểm tra giỏ hàng', async () => {
    await inventoryPage.header.goToCart();
    await cartPage.waitForPageDisplayed();

    const actualProducts = await inventoryItemDetail.getProducts();
    expect(actualProducts).toEqual([expectedProduct]);
    expect(await cartPage.getProductQuantity(product)).toBe(quantity);
  });

  await test.step('Điền thông tin nhận hàng', async () => {
    await cartPage.checkout();
    await checkoutInformationPage.fillInformation(checkoutInfo.valid);
    await checkoutInformationPage.continueToOverview();
  });

  await test.step('Xem lại đơn hàng', async () => {
    await checkoutOverviewPage.waitForPageDisplayed();

    expect(await inventoryItemDetail.getProducts()).toEqual([expectedProduct]);
    expect(await checkoutOverviewPage.getProductQuantity(product)).toBe(quantity);
    const itemTotal = await checkoutOverviewPage.getItemTotal();
    const tax = await checkoutOverviewPage.getTax();
    expect(itemTotal).toBe(product.price);
    expect(await checkoutOverviewPage.getTotal()).toBeCloseTo(itemTotal + tax, 2);
  });

  await test.step('Hoàn tất đơn hàng', async () => {
    await checkoutOverviewPage.finish();
    expect(await checkoutCompletePage.isPageDisplayed()).toBe(true);

    expect(await checkoutCompletePage.getConfirmationMessage()).toBe(
      successMessages.checkout.orderCompleted.text,
    );
    await expect.poll(() => checkoutCompletePage.header.getCartBadgeCount()).toBe(0);
  });
});
