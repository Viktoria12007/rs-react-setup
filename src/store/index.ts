import { create } from 'zustand';
import { createProductsSlice } from './productsSlice.ts';
import type { StoreState } from '../types/types.ts';
import { createCartSlice } from './cartSlice.ts';

export const useAppStore = create<StoreState>((...args) => ({
  ...createProductsSlice(...args),
  ...createCartSlice(...args),
}));
