import { useAppStore } from '../store';

const BUTTON_CLASS =
  'size-8 cursor-pointer rounded-lg border border-slate-300 font-bold hover:bg-slate-100 dark:border-slate-600 dark:hover:bg-slate-700';

interface IQuantityControlProps {
  productId: number;
  title: string;
  quantity: number;
}

export default function QuantityControl({ productId, title, quantity }: IQuantityControlProps) {
  const setQuantity = useAppStore((state) => state.setQuantity);

  return (
    <fieldset className="flex items-center gap-2" aria-label={`Quantity of ${title}`}>
      <button
        type="button"
        aria-label="Decrease quantity"
        onClick={() => setQuantity(productId, quantity - 1)}
        className={BUTTON_CLASS}
      >
        −
      </button>
      <span className="min-w-6 text-center tabular-nums">{quantity}</span>
      <button
        type="button"
        aria-label="Increase quantity"
        onClick={() => setQuantity(productId, quantity + 1)}
        className={BUTTON_CLASS}
      >
        +
      </button>
    </fieldset>
  );
}
