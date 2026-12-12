import { test as setup } from '../fixtures';
import { STORAGE_STATE } from '../playwright.config';

setup('đăng nhập và lưu storageState', async ({ page, loginPage, inventoryPage, userTypes }) => {
  await loginPage.goto();
  await loginPage.login(userTypes.standard);
  await inventoryPage.waitForPageDisplayed();

  await page.context().storageState({ path: STORAGE_STATE });
});
