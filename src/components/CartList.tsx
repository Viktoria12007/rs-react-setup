import { useAppStore } from '../store';
import CartRow from './CartRow.tsx';
import ErrorMessage from './ErrorMessage.tsx';
import Loader from './Loader.tsx';

interface ICartListProps {
  flyout?: boolean;
}

export default function CartList({ flyout }: ICartListProps) {
  const items = useAppStore((state) => state.cart);
  const status = useAppStore((state) => state.status);
  const loadProducts = useAppStore((state) => state.loadProducts);

  if (items.length === 0) return <p className="py-3">Your cart is empty.</p>;

  return (
    <>
      {(status === 'idle' || status === 'loading') && !flyout && <Loader />}
      {(status === 'idle' || status === 'loading') && flyout && <span>Cart is loading...</span>}
      {status === 'error' && (
        <ErrorMessage message={'Could not load the cart.'} action={loadProducts} />
      )}
      {status === 'success' && (
        <ul className="divide-y divide-slate-200 dark:divide-slate-700">
          {items.map((item) => (
            <CartRow key={item.productId} item={item} />
          ))}
        </ul>
      )}
    </>
  );
}
