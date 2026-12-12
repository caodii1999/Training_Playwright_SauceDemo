import { Message } from '../models/Message';

export const successMessages = {
  checkout: {
    orderCompleted: new Message('Thank you for your order!'),
  },
};

export type SuccessMessages = typeof successMessages;
