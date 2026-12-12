import { test as base } from './locale.fixture';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { InventoryItemDetail } from '../pages/InventoryItemDetail';
import { CartPage } from '../pages/CartPage';
import { CheckoutInformationPage } from '../pages/CheckoutInformationPage';
import { CheckoutOverviewPage } from '../pages/CheckoutOverviewPage';
import { CheckoutCompletePage } from '../pages/CheckoutCompletePage';

type PageFixtures = {
  loginPage: LoginPage;
  inventoryPage: InventoryPage;
  inventoryItemDetail: InventoryItemDetail;
  cartPage: CartPage;
  checkoutInformationPage: CheckoutInformationPage;
  checkoutOverviewPage: CheckoutOverviewPage;
  checkoutCompletePage: CheckoutCompletePage;
};

export const test = base.extend<PageFixtures>({
  loginPage: async ({ page, text }, use) => {
    await use(new LoginPage(page, text));
  },
  inventoryPage: async ({ page, text }, use) => {
    await use(new InventoryPage(page, text));
  },
  inventoryItemDetail: async ({ page }, use) => {
    await use(new InventoryItemDetail(page));
  },
  cartPage: async ({ page, text }, use) => {
    await use(new CartPage(page, text));
  },
  checkoutInformationPage: async ({ page, text }, use) => {
    await use(new CheckoutInformationPage(page, text));
  },
  checkoutOverviewPage: async ({ page, text }, use) => {
    await use(new CheckoutOverviewPage(page, text));
  },
  checkoutCompletePage: async ({ page, text }, use) => {
    await use(new CheckoutCompletePage(page, text));
  },
});
