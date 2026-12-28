import type { CartSlice, SliceCreator, StoreState } from '../types/types.ts';

export const createCartSlice: SliceCreator<CartSlice> = (set) => ({
  cart: [],
  addItem: (product) =>
    set((state) => {
      const isExist = state.cart.find((item) => item.productId === product.id);
      if (isExist) return state;
      return { cart: [...state.cart, { productId: product.id, quantity: 1 }] };
    }),
  removeItem: (productId) =>
    set((state) => ({ cart: state.cart.filter((item) => item.productId !== productId) })),
  setQuantity: (productId, quantity) =>
    set((state) => {
      return quantity <= 0
        ? { cart: state.cart.filter((item) => item.productId !== productId) }
        : {
            cart: state.cart.map((item) =>
              item.productId === productId
                ? {
                    productId: item.productId,
                    quantity: quantity,
                  }
                : item,
            ),
          };
    }),
  clearCart: () => set(() => ({ cart: [] })),
});

export function selectTotalPrice({ cart, products }: StoreState) {
  return cart.reduce((acc, item) => {
    const product = products.find((_item) => _item.id === item.productId);
    if (!product) return acc;
    return acc + product.price * item.quantity;
  }, 0);
}

export function selectHasItems({ cart }: StoreState) {
  return cart.length > 0;
}
