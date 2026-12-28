import CartList from './CartList.tsx';
import { formatPrice } from '../shared/functions.ts';
import { useAppStore } from '../store';
import { selectHasItems, selectTotalPrice } from '../store/cartSlice.ts';

export default function CartPage() {
  const hasItems = useAppStore(selectHasItems);
  const clearCart = useAppStore((state) => state.clearCart);
  const totalPrice = useAppStore(selectTotalPrice);
  const status = useAppStore((state) => state.status);

  return (
    <section className="mx-auto max-w-3xl">
      <h1 className="mb-6 text-2xl font-bold">Cart</h1>
      <CartList />
      {hasItems && status === 'success' && (
        <div className="flex items-center justify-between border-t border-slate-300 pt-4 dark:border-slate-600">
          <button
            type="button"
            onClick={clearCart}
            className="cursor-pointer text-sm text-red-700 hover:underline dark:text-red-400"
          >
            Clear cart
          </button>
          <p className="text-lg font-bold">Total: {formatPrice(totalPrice)}</p>
        </div>
      )}
    </section>
  );
}
