import type { Product } from '../types/types.ts';

const API_URL = 'https://fakestoreapi.com';

export async function fetchJSON<T>(url: string, signal: AbortSignal): Promise<T> {
  const response = await fetch(`${url}/products`, { signal });

  if (!response.ok) {
    throw new Error(`The store replied with status ${response.status}`);
  }

  return await response.json();
}

export async function getProducts(signal: AbortSignal) {
  return await fetchJSON<Product[]>(API_URL, signal);
}
