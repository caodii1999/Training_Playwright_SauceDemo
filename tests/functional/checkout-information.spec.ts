import { test, expect } from '../../fixtures';

test.describe('Checkout information', () => {
  test.beforeEach(async ({ checkoutInformationPage }) => {
    await checkoutInformationPage.goto();
    await checkoutInformationPage.waitForPageDisplayed();
  });

  test('bỏ trống First Name', async ({ checkoutInformationPage, checkoutInfo, errorMessages }) => {
    await checkoutInformationPage.fillInformation(checkoutInfo.missingFirstName);
    await checkoutInformationPage.continueToOverview();

    expect(await checkoutInformationPage.getErrorMessage()).toBe(
      errorMessages.checkout.firstNameRequired.text,
    );
  });

  test('bỏ trống Last Name', async ({ checkoutInformationPage, checkoutInfo, errorMessages }) => {
    await checkoutInformationPage.fillInformation(checkoutInfo.missingLastName);
    await checkoutInformationPage.continueToOverview();

    expect(await checkoutInformationPage.getErrorMessage()).toBe(
      errorMessages.checkout.lastNameRequired.text,
    );
  });

  test('bỏ trống Postal Code', async ({ checkoutInformationPage, checkoutInfo, errorMessages }) => {
    await checkoutInformationPage.fillInformation(checkoutInfo.missingPostalCode);
    await checkoutInformationPage.continueToOverview();

    expect(await checkoutInformationPage.getErrorMessage()).toBe(
      errorMessages.checkout.postalCodeRequired.text,
    );
  });

  test('đóng thông báo lỗi', async ({ checkoutInformationPage }) => {
    await checkoutInformationPage.continueToOverview();
    await checkoutInformationPage.dismissError();

    await expect.poll(() => checkoutInformationPage.isErrorDisplayed()).toBe(false);
  });

  test('Cancel quay về Cart', async ({ checkoutInformationPage, cartPage }) => {
    await checkoutInformationPage.cancel();

    expect(await cartPage.isPageDisplayed()).toBe(true);
  });
});
