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

  await test.step('Step 1: Mở trang Login, đăng nhập bằng standard_user và chờ vào trang Inventory', async () => {
    await loginPage.goto();
    await loginPage.login(userTypes.standard);
    await inventoryPage.waitForPageDisplayed();
  });

  const expectedProduct = await inventoryPage.getProductInfo(product);

  await test.step(`Step 2: Bấm Add to cart 1 lần cho sản phẩm "${product.name}" ở trang Inventory | VP: sản phẩm chuyển sang trạng thái đã thêm (hiện nút Remove), badge giỏ hàng là ${quantity}`, async () => {
    await inventoryPage.addToCart(product);

    await expect.poll(() => inventoryPage.isInCart(product)).toBe(true);
    await expect.poll(() => inventoryPage.header.getCartBadgeCount()).toBe(quantity);
  });

  await test.step(`Step 3: Bấm icon giỏ hàng để mở trang Cart | VP: giỏ chỉ có đúng 1 sản phẩm, tên và giá giống ở trang Inventory, số lượng (QTY) là ${quantity}`, async () => {
    await inventoryPage.header.goToCart();
    await cartPage.waitForPageDisplayed();

    const actualProducts = await inventoryItemDetail.getProducts();
    expect(actualProducts).toEqual([expectedProduct]);
    expect(await cartPage.getProductQuantity(product)).toBe(quantity);
  });

  await test.step('Step 4: Bấm Checkout ở giỏ hàng, điền First Name, Last Name, Postal Code hợp lệ rồi bấm Continue', async () => {
    await cartPage.checkout();
    await checkoutInformationPage.fillInformation(checkoutInfo.valid);
    await checkoutInformationPage.continueToOverview();
  });

  await test.step(`Step 5: Xem lại đơn hàng ở trang Checkout Overview | VP: tên và giá sản phẩm giống ở trang Inventory, số lượng (QTY) là ${quantity}, Item total bằng giá sản phẩm, Total bằng Item total cộng Tax`, async () => {
    await checkoutOverviewPage.waitForPageDisplayed();

    expect(await inventoryItemDetail.getProducts()).toEqual([expectedProduct]);
    expect(await checkoutOverviewPage.getProductQuantity(product)).toBe(quantity);
    const itemTotal = await checkoutOverviewPage.getItemTotal();
    const tax = await checkoutOverviewPage.getTax();
    expect(itemTotal).toBe(product.price);
    expect(await checkoutOverviewPage.getTotal()).toBeCloseTo(itemTotal + tax, 2);
  });

  await test.step(`Step 6: Bấm Finish để đặt hàng | VP: vào trang Checkout Complete, hiện thông báo "${successMessages.checkout.orderCompleted.text}", giỏ hàng trống`, async () => {
    await checkoutOverviewPage.finish();
    expect(await checkoutCompletePage.isPageDisplayed()).toBe(true);

    expect(await checkoutCompletePage.getConfirmationMessage()).toBe(
      successMessages.checkout.orderCompleted.text,
    );
    await expect.poll(() => checkoutCompletePage.header.getCartBadgeCount()).toBe(0);
  });
});
