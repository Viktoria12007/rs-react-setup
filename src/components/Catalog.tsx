import { useEffect } from 'react';
import Loader from './Loader.tsx';
import ProductCard from './ProductCard.tsx';
import { useAppStore } from '../store';

export default function Catalog() {
  const loadProducts = useAppStore((state) => state.loadProducts);
  const status = useAppStore((state) => state.status);
  const products = useAppStore((state) => state.products);

  useEffect(() => {
    void loadProducts();
  }, [loadProducts]);

  return (
    <section>
      <h2 className="mb-6 text-2xl font-bold">Catalog</h2>
      {status === 'loading' && <Loader />}
      {status === 'error' && (
        <div role="alert" className="flex flex-wrap items-center gap-4">
          <p>Could not load the products.</p>
          <button
            type="button"
            onClick={() => loadProducts()}
            className="cursor-pointer rounded-lg bg-indigo-600 px-3 py-2 text-sm font-medium text-white hover:bg-indigo-700"
          >
            Try again
          </button>
        </div>
      )}
      {status === 'success' && (
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </ul>
      )}
    </section>
  );
}
