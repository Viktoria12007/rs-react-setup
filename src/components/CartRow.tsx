import type { CartItem } from '../types/types.ts';
import { formatPrice } from '../shared/functions.ts';
import { useAppStore } from '../store';
import QuantityControl from './QuantityControl.tsx';

interface ICartRowProps {
  item: CartItem;
}

export default function CartRow({ item }: ICartRowProps) {
  const { productId, quantity } = item;
  const removeItem = useAppStore((state) => state.removeItem);
  const product = useAppStore((state) =>
    state.products.find((_product) => _product.id === productId),
  );

  return (
    product && (
      <li className="flex gap-3 py-3">
        <img
          src={product.image}
          alt=""
          className="size-16 shrink-0 rounded-lg bg-white object-contain p-1"
        />
        <div className="min-w-0 flex-1">
          <p className="truncate font-medium" title={product.title}>
            {product.title}
          </p>
          <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-2">
            <QuantityControl productId={product.id} title={product.title} quantity={quantity} />
            <button
              type="button"
              aria-label={`Remove ${product.title}`}
              onClick={() => removeItem(product.id)}
              className="cursor-pointer text-sm text-red-700 hover:underline dark:text-red-400"
            >
              Remove
            </button>
            <p className="ml-auto font-bold tabular-nums">
              {formatPrice(product.price * quantity)}
            </p>
          </div>
        </div>
      </li>
    )
  );
}
