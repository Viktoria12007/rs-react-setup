import { create } from 'zustand';
import { createProductsSlice } from './productsSlice.ts';
import type { StoreState } from '../types/types.ts';
import { createCartSlice } from './cartSlice.ts';
import { devtools, persist } from 'zustand/middleware';

export const useAppStore = create<StoreState>()(
  devtools(
    persist(
      (...args) => ({
        ...createProductsSlice(...args),
        ...createCartSlice(...args),
      }),
      {
        name: 'mini-shop',
        partialize: (state) => ({ cart: state.cart }),
      },
    ),
  ),
);
