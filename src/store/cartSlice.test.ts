import { beforeEach, describe, expect, it } from 'vitest';
import { backpack, products, resetStore, ring } from '../test/helpers.ts';
import { selectHasItems, selectTotalPrice } from './cartSlice.ts';
import { useAppStore } from './index.ts';

const store = () => useAppStore.getState();

beforeEach(resetStore);

describe('cart actions', () => {
  it('starts with an empty cart', () => {
    expect(store().cart).toEqual([]);
  });

  it('adds a product with quantity 1', () => {
    store().addItem(backpack);
    expect(store().cart).toEqual([{ productId: 1, quantity: 1 }]);
  });

  it('does not add the same product twice', () => {
    store().addItem(backpack);
    store().setQuantity(1, 5);
    store().addItem(backpack);
    expect(store().cart).toEqual([{ productId: 1, quantity: 5 }]);
  });

  it('changes the quantity of the given product only', () => {
    store().addItem(backpack);
    store().addItem(ring);
    store().setQuantity(1, 5);
    expect(store().cart).toEqual([
      { productId: 1, quantity: 5 },
      { productId: 2, quantity: 1 },
    ]);
  });

  it.each([0, -1])('removes the product when the quantity becomes %i', (quantity) => {
    store().addItem(backpack);
    store().addItem(ring);
    store().setQuantity(1, quantity);
    expect(store().cart).toEqual([{ productId: 2, quantity: 1 }]);
  });

  it('removes the given product only', () => {
    store().addItem(backpack);
    store().addItem(ring);
    store().removeItem(1);
    expect(store().cart).toEqual([{ productId: 2, quantity: 1 }]);
  });

  it('clears the cart', () => {
    store().addItem(backpack);
    store().addItem(ring);
    store().clearCart();
    expect(store().cart).toEqual([]);
  });
});

describe('cart selectors', () => {
  it('selectTotalPrice sums price × quantity', () => {
    useAppStore.setState({
      products,
      cart: [
        { productId: 1, quantity: 2 },
        { productId: 2, quantity: 3 },
      ],
    });

    expect(selectTotalPrice(store())).toBe(228.5);
  });

  it('selectTotalPrice skips products that are not in the catalog', () => {
    useAppStore.setState({
      products,
      cart: [
        { productId: 1, quantity: 1 },
        { productId: 999, quantity: 4 },
      ],
    });

    expect(selectTotalPrice(store())).toBe(100);
  });

  it('selectHasItems tells whether the cart has items', () => {
    expect(selectHasItems(store())).toBe(false);

    store().addItem(backpack);

    expect(selectHasItems(store())).toBe(true);
  });
});

describe('cart persistence', () => {
  it('saves only the cart to localStorage', () => {
    useAppStore.setState({ products, status: 'success' });
    store().addItem(backpack);

    const saved = JSON.parse(localStorage.getItem('mini-shop') ?? '{}');

    expect(saved.state).toEqual({ cart: [{ productId: 1, quantity: 1 }] });
  });

  it('restores the cart from localStorage', async () => {
    const cart = [{ productId: 2, quantity: 3 }];
    localStorage.setItem('mini-shop', JSON.stringify({ state: { cart }, version: 0 }));

    await useAppStore.persist.rehydrate();

    expect(store().cart).toEqual(cart);
  });
});
