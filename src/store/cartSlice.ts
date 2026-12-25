import type { CartSlice, SliceCreator } from '../types/types.ts';

export const createCartSlice: SliceCreator<CartSlice> = (set) => ({
  cart: [],
  addItem: (product) => set((state) => ({ cart: [...state.cart, { product, quantity: 1 }] })),
  removeItem: (productId) =>
    set((state) => ({ cart: state.cart.filter((item) => item.product.id !== productId) })),
  setQuantity: (productId, quantity) =>
    set((state) => {
      return quantity <= 0
        ? { cart: state.cart.filter((item) => item.product.id !== productId) }
        : {
            cart: state.cart.map((item) =>
              item.product.id === productId
                ? {
                    product: item.product,
                    quantity: quantity,
                  }
                : item,
            ),
          };
    }),
  clearCart: () => set(() => ({ cart: [] })),
});
