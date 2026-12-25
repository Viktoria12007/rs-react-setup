import type { ProductsSlice, SliceCreator } from '../types/types.ts';

export const createProductsSlice: SliceCreator<ProductsSlice> = (set) => ({
  products: [],
  setProducts: (products) => set(() => ({ products })),
});
