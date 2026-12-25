import CartList from './CartList.tsx';
import { formatPrice } from '../shared/functions.ts';
import { useAppStore } from '../store';

export default function CartPage() {
  const hasItems = useAppStore((state) => state.cart.length > 0);
  const clearCart = useAppStore((state) => state.clearCart);
  const totalPrice = useAppStore((state) =>
    state.cart.reduce((acc, item) => acc + item.product.price * item.quantity, 0),
  );

  return (
    <section className="mx-auto max-w-3xl">
      <h1 className="mb-6 text-2xl font-bold">Cart</h1>
      <CartList />
      {hasItems && (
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
