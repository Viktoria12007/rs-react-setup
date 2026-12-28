import type { Product } from '../types/types.ts';

const API_URL = 'https://fakestoreapi.com';

export async function fetchJSON<T>(url: string): Promise<T> {
  const response = await fetch(`${url}/products`);

  if (!response.ok) {
    throw new Error(`The store replied with status ${response.status}`);
  }

  return await response.json();
}

export async function getProducts() {
  return await fetchJSON<Product[]>(API_URL);
}
