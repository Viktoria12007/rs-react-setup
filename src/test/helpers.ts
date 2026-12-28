import { vi } from 'vitest';
import { useAppStore } from '../store';
import type { Product } from '../types/types.ts';

export const backpack: Product = {
  id: 1,
  title: 'Backpack',
  price: 100,
  description: 'A backpack for every day',
  category: 'bags',
  image: 'https://example.com/backpack.png',
  rating: { rate: 4, count: 10 },
};

export const ring: Product = {
  id: 2,
  title: 'Ring',
  price: 9.5,
  description: 'A silver ring',
  category: 'jewelery',
  image: 'https://example.com/ring.png',
  rating: { rate: 5, count: 3 },
};

export const products = [backpack, ring];

export function resetStore() {
  useAppStore.setState(useAppStore.getInitialState(), true);
  localStorage.clear();
}

export function mockFetch() {
  const fetchMock = vi.fn<typeof fetch>(async () => await Response.json(products));
  vi.stubGlobal('fetch', fetchMock);
  return fetchMock;
}
