import { SortOption } from '../models/SortOption';

export const sortOptions = {
  nameAsc: new SortOption('Name (A to Z)'),
  nameDesc: new SortOption('Name (Z to A)'),
  priceAsc: new SortOption('Price (low to high)'),
  priceDesc: new SortOption('Price (high to low)'),
};

export type SortOptions = typeof sortOptions;
