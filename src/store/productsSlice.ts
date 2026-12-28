import type { ProductsSlice, SliceCreator } from '../types/types.ts';
import { getProducts } from '../api/api.ts';

export const createProductsSlice: SliceCreator<ProductsSlice> = (set, get) => ({
  products: [],
  status: 'idle',
  error: null,
  loadProducts: async () => {
    const { status } = get();
    if (status === 'success' || status === 'loading') return;
    set({ status: 'loading' });
    set({ error: null });
    try {
      const data = await getProducts();
      set({ status: 'success' });
      set({ products: data });
    } catch (error: unknown) {
      set({ status: 'error' });
      set({ error: error });
    }
  },
});
