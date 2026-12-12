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

  await test.step(`Step 1: Bấm Add to cart cho ${quantity} sản phẩm đầu tiên ở trang Inventory | VP: badge giỏ hàng là ${quantity}`, async () => {
    await inventoryPage.addMultipleProducts(quantity);

    await expect.poll(() => inventoryPage.header.getCartBadgeCount()).toBe(quantity);
  });

  await test.step(`Step 2: Mở trang Cart và bấm Remove sản phẩm "${removedProduct.name}" | VP: giỏ chỉ còn ${expectedProducts.length} sản phẩm còn lại, tên và giá giống ở trang Inventory, badge giỏ hàng là ${quantity - 1}`, async () => {
    await inventoryPage.header.goToCart();
    await cartPage.waitForPageDisplayed();
    await cartPage.removeFromCart(removedProduct);

    await expect.poll(() => inventoryItemDetail.getProducts()).toEqual(expectedProducts);
    await expect.poll(() => cartPage.header.getCartBadgeCount()).toBe(quantity - 1);
  });

  await test.step('Step 3: Bấm Checkout ở giỏ hàng, điền First Name, Last Name, Postal Code hợp lệ rồi bấm Continue', async () => {
    await cartPage.checkout();
    await checkoutInformationPage.fillInformation(checkoutInfo.valid);
    await checkoutInformationPage.continueToOverview();
  });

  await test.step(`Step 4: Xem lại đơn hàng ở trang Checkout Overview | VP: đơn có đúng ${expectedProducts.length} sản phẩm còn lại, Item total bằng tổng giá các sản phẩm đó, Total bằng Item total cộng Tax`, async () => {
    await checkoutOverviewPage.waitForPageDisplayed();

    expect(await inventoryItemDetail.getProducts()).toEqual(expectedProducts);
    const itemTotal = await checkoutOverviewPage.getItemTotal();
    const tax = await checkoutOverviewPage.getTax();
    expect(itemTotal).toBeCloseTo(expectedItemTotal, 2);
    expect(await checkoutOverviewPage.getTotal()).toBeCloseTo(itemTotal + tax, 2);
  });

  await test.step(`Step 5: Bấm Finish để đặt hàng | VP: hiện thông báo "${successMessages.checkout.orderCompleted.text}", giỏ hàng trống`, async () => {
    await checkoutOverviewPage.finish();

    expect(await checkoutCompletePage.getConfirmationMessage()).toBe(
      successMessages.checkout.orderCompleted.text,
    );
    await expect.poll(() => checkoutCompletePage.header.getCartBadgeCount()).toBe(0);
  });
});
