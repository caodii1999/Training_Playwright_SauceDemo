import { test as base } from '@playwright/test';
import { userTypes, UserTypes } from '../test-data/userTypes';
import { products, Products } from '../test-data/products';
import { sortOptions, SortOptions } from '../test-data/sortOptions';
import { checkoutInfo, CheckoutInfoData } from '../test-data/checkoutInfo';
import { errorMessages, ErrorMessages } from '../test-data/errorMessages';
import { successMessages, SuccessMessages } from '../test-data/successMessages';

type DataFixtures = {
  userTypes: UserTypes;
  products: Products;
  sortOptions: SortOptions;
  checkoutInfo: CheckoutInfoData;
  errorMessages: ErrorMessages;
  successMessages: SuccessMessages;
};

export const test = base.extend<DataFixtures>({
  userTypes: async ({}, use) => {
    await use(userTypes);
  },
  products: async ({}, use) => {
    await use(products);
  },
  sortOptions: async ({}, use) => {
    await use(sortOptions);
  },
  checkoutInfo: async ({}, use) => {
    await use(checkoutInfo);
  },
  errorMessages: async ({}, use) => {
    await use(errorMessages);
  },
  successMessages: async ({}, use) => {
    await use(successMessages);
  },
});
