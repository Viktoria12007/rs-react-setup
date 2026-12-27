import { formatPrice } from '../shared/functions.ts';
import { useState } from 'react';
import { useAppStore } from '../store';
import CartList from './CartList.tsx';
import { selectHasItems, selectTotalPrice } from '../store/cartSlice.ts';

export default function CartFlyout() {
  const [isOpen, setIsOpen] = useState(false);
  const totalPrice = useAppStore(selectTotalPrice);
  const totalCount = useAppStore((state) =>
    state.cart.reduce((acc, item) => acc + item.quantity, 0),
  );
  const status = useAppStore((state) => state.status);
  const hasItems = useAppStore(selectHasItems);

  return (
    <aside
      aria-label="CartPage summary"
      className="fixed right-4 bottom-4 z-20 w-96 max-w-[calc(100vw-2rem)] overflow-hidden rounded-xl border border-slate-300 bg-white shadow-xl dark:border-slate-600 dark:bg-slate-800"
    >
      {isOpen && (
        <div id="cart-flyout-items" className="max-h-[50vh] overflow-y-auto px-4">
          <CartList />
        </div>
      )}
      <button
        type="button"
        aria-expanded={isOpen}
        aria-controls={isOpen ? 'cart-flyout-items' : undefined}
        onClick={() => setIsOpen(!isOpen)}
        className="flex w-full cursor-pointer items-center justify-between gap-4 bg-indigo-600 px-4 py-3 font-medium text-white hover:bg-indigo-700"
      >
        {hasItems && (status === 'loading' || status === 'idle') && <span>Cart is loading...</span>}
        {hasItems && status === 'error' && <span>Could not load the cart</span>}
        {(!hasItems || status === 'success') && (
          <>
            <span>
              🛒 {totalCount} {totalCount === 1 ? 'item' : 'items'}
            </span>
            <span className="tabular-nums">{formatPrice(totalPrice)}</span>
          </>
        )}
        <span aria-hidden="true">{isOpen ? '▼' : '▲'}</span>
      </button>
    </aside>
  );
}
