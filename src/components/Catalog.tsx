import { useCallback, useEffect, useRef, useState } from 'react';
import { getProducts } from '../api/api.ts';
import type { Product, ResponseState } from '../types/types.ts';
import Loader from './Loader.tsx';
import ProductCard from './ProductCard.tsx';

export default function Catalog() {
  const [response, setResponse] = useState<ResponseState<Product[]>>({ status: 'loading' });
  const controller = useRef<AbortController | null>(null);

  const loadProducts = useCallback(() => {
    controller.current = new AbortController();

    getProducts(controller.current.signal).then(
      (result) => {
        if (controller.current?.signal.aborted) return;
        setResponse({ status: 'success', data: result });
      },
      (error: unknown) => {
        if (controller.current?.signal.aborted) return;
        setResponse({ status: 'error', error });
      },
    );
  }, []);

  useEffect(() => {
    loadProducts();
    return () => controller.current?.abort();
  }, [loadProducts]);

  return (
    <section>
      <h1 className="mb-6 text-2xl font-bold">Catalog</h1>
      {response.status === 'loading' && <Loader />}
      {response.status === 'error' && (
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
      {response.status === 'success' && (
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {response.data.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </ul>
      )}
    </section>
  );
}
