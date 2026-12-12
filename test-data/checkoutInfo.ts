import { CheckoutInfo } from '../models/CheckoutInfo';

export const checkoutInfo = {
  valid: new CheckoutInfo('Test', 'User', '70000'),
  missingFirstName: new CheckoutInfo('', 'User', '70000'),
  missingLastName: new CheckoutInfo('Test', '', '70000'),
  missingPostalCode: new CheckoutInfo('Test', 'User', ''),
};

export type CheckoutInfoData = typeof checkoutInfo;
