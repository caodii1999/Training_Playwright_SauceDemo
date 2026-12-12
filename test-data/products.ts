import { Product } from '../models/Product';

export const products = {
  backpack: new Product('Sauce Labs Backpack', 29.99),
  bikeLight: new Product('Sauce Labs Bike Light', 9.99),
  boltTShirt: new Product('Sauce Labs Bolt T-Shirt', 15.99),
  fleeceJacket: new Product('Sauce Labs Fleece Jacket', 49.99),
  onesie: new Product('Sauce Labs Onesie', 7.99),
  redTShirt: new Product('Test.allTheThings() T-Shirt (Red)', 15.99),
};

export type Products = typeof products;
