import { Message } from '../models/Message';

export const errorMessages = {
  login: {
    lockedOut: new Message('Epic sadface: Sorry, this user has been locked out.'),
    invalidCredentials: new Message('Epic sadface: Username and password do not match any user in this service'),
    usernameRequired: new Message('Epic sadface: Username is required'),
    passwordRequired: new Message('Epic sadface: Password is required'),
  },
  checkout: {
    firstNameRequired: new Message('Error: First Name is required'),
    lastNameRequired: new Message('Error: Last Name is required'),
    postalCodeRequired: new Message('Error: Postal Code is required'),
  },
};

export type ErrorMessages = typeof errorMessages;
