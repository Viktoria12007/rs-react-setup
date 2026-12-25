import { useAppStore } from '../store';
import CartRow from './CartRow.tsx';

export default function CartList() {
  const items = useAppStore((state) => state.cart);

  if (items.length === 0) return <p className="py-3">Your cart is empty.</p>;

  return (
    <ul className="divide-y divide-slate-200 dark:divide-slate-700">
      {items.map((item) => (
        <CartRow key={item.product.id} item={item} />
      ))}
    </ul>
  );
}
