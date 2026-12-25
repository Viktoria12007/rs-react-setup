import type { Product } from '../types/types.ts';
import { formatPrice } from '../shared/functions.ts';
import QuantityControl from './QuantityControl.tsx';
import { useAppStore } from '../store';

interface IProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: IProductCardProps) {
  const addItem = useAppStore((state) => state.addItem);
  const quantity = useAppStore((state) => {
    const itemQuantity = state.cart.find((item) => item.product.id === product.id)?.quantity;
    return itemQuantity ?? 0;
  });

  return (
    <li className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-800">
      <div className="rounded-lg bg-white p-3">
        <img src={product.image} alt="" loading="lazy" className="h-40 w-full object-contain" />
      </div>
      <p className="text-xs text-slate-500 capitalize dark:text-slate-400">{product.category}</p>
      <h2 className="line-clamp-2 font-medium" title={product.title}>
        {product.title}
      </h2>
      <div className="mt-auto flex min-h-10 items-center justify-between gap-2">
        <p className="text-lg font-bold">{formatPrice(product.price)}</p>
        {quantity > 0 ? (
          <QuantityControl productId={product.id} title={product.title} quantity={quantity} />
        ) : (
          <button
            type="button"
            aria-label={`Add to cart: ${product.title}`}
            onClick={() => addItem(product)}
            className="cursor-pointer rounded-lg bg-indigo-600 px-3 py-2 text-sm font-medium text-white hover:bg-indigo-700"
          >
            Add to cart
          </button>
        )}
      </div>
    </li>
  );
}
