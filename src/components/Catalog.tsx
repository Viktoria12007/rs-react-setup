import { useEffect } from 'react';
import Loader from './Loader.tsx';
import ProductCard from './ProductCard.tsx';
import { useAppStore } from '../store';
import ErrorMessage from './ErrorMessage.tsx';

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
        <ErrorMessage message={'Could not load the products.'} action={loadProducts} />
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
