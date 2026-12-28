import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { mockFetch, products, resetStore } from '../test/helpers.ts';
import { useAppStore } from './index.ts';

const store = () => useAppStore.getState();

beforeEach(resetStore);
afterEach(() => {
  vi.unstubAllGlobals();
});

describe('loadProducts', () => {
  it('goes from idle through loading to success and stores the products', async () => {
    const fetchMock = mockFetch();
    expect(store().status).toBe('idle');
    const loading = store().loadProducts();
    expect(store().status).toBe('loading');
    await loading;
    expect(store()).toMatchObject({ status: 'success', products, error: null });
    expect(fetchMock).toHaveBeenCalledExactlyOnceWith('https://fakestoreapi.com/products');
  });

  it('stores the error when the server replies with an error status', async () => {
    mockFetch().mockResolvedValueOnce(new Response(null, { status: 500 }));
    await store().loadProducts();
    expect(store().status).toBe('error');
    expect(store().products).toEqual([]);
    expect(store().error).toEqual(new Error('The store replied with status 500'));
  });

  it('stores the error when the request fails', async () => {
    const error = new Error('No connection');
    mockFetch().mockRejectedValueOnce(error);
    await store().loadProducts();
    expect(store()).toMatchObject({ status: 'error', products: [] });
    expect(store().error).toBe(error);
  });

  it('can load again after an error and clears the error', async () => {
    mockFetch().mockRejectedValueOnce(new Error('No connection'));
    await store().loadProducts();
    expect(store().status).toBe('error');
    await store().loadProducts();
    expect(store()).toMatchObject({ status: 'success', products, error: null });
  });

  it('does not send a second request while loading or after success', async () => {
    const fetchMock = mockFetch();
    await Promise.all([store().loadProducts(), store().loadProducts()]);
    await store().loadProducts();
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });
});
