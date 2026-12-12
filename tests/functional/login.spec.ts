import { test, expect } from '../../fixtures';

// Test login phải bắt đầu ở trạng thái chưa đăng nhập.
test.use({ storageState: { cookies: [], origins: [] } });

test.describe('Login', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.goto();
  });

  test('đăng nhập thành công', async ({ loginPage, inventoryPage, userTypes }) => {
    await loginPage.login(userTypes.standard);

    expect(await inventoryPage.isPageDisplayed()).toBe(true);
  });

  test('user bị khoá', async ({ loginPage, userTypes, errorMessages }) => {
    await loginPage.login(userTypes.lockedOut);

    expect(await loginPage.getErrorMessage()).toBe(errorMessages.login.lockedOut.text);
  });

  test('sai username và mật khẩu', async ({ loginPage, userTypes, errorMessages }) => {
    await loginPage.login(userTypes.invalid);

    expect(await loginPage.getErrorMessage()).toBe(errorMessages.login.invalidCredentials.text);
  });

  test('bỏ trống username', async ({ loginPage, userTypes, errorMessages }) => {
    await loginPage.login(userTypes.missingUsername);

    expect(await loginPage.getErrorMessage()).toBe(errorMessages.login.usernameRequired.text);
  });

  test('bỏ trống password', async ({ loginPage, userTypes, errorMessages }) => {
    await loginPage.login(userTypes.missingPassword);

    expect(await loginPage.getErrorMessage()).toBe(errorMessages.login.passwordRequired.text);
  });

  test('đóng thông báo lỗi', async ({ loginPage, userTypes }) => {
    await loginPage.login(userTypes.invalid);
    await loginPage.dismissError();

    await expect.poll(() => loginPage.isErrorDisplayed()).toBe(false);
  });
});
