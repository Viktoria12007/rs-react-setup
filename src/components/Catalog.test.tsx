import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { useAppStore } from '../store';
import { mockFetch, resetStore } from '../test/helpers.ts';
import Catalog from './Catalog.tsx';

beforeEach(resetStore);
afterEach(() => {
  vi.unstubAllGlobals();
});

describe('Catalog', () => {
  it('shows the loader and then the products', async () => {
    mockFetch();
    render(<Catalog />);
    expect(screen.getByRole('status')).toHaveTextContent('Loading…');
    const cards = await screen.findAllByRole('listitem');
    expect(cards).toHaveLength(2);
    expect(within(cards[0]).getByRole('heading', { name: 'Backpack' })).toBeInTheDocument();
    expect(within(cards[0]).getByText('bags')).toBeInTheDocument();
    expect(within(cards[0]).getByText('$100.00')).toBeInTheDocument();
    expect(within(cards[1]).getByText('$9.50')).toBeInTheDocument();
    expect(screen.queryByRole('status')).not.toBeInTheDocument();
  });
  it('shows an error and loads the products after "Try again"', async () => {
    const user = userEvent.setup();
    mockFetch().mockRejectedValueOnce(new Error('No connection'));
    render(<Catalog />);
    expect(await screen.findByRole('alert')).toHaveTextContent('Could not load the products.');
    await user.click(screen.getByRole('button', { name: 'Try again' }));
    expect(await screen.findByRole('heading', { name: 'Backpack' })).toBeInTheDocument();
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
  });
  it('replaces "Add to cart" with the quantity control of that product', async () => {
    const user = userEvent.setup();
    mockFetch();
    render(<Catalog />);
    await user.click(await screen.findByRole('button', { name: 'Add to cart: Backpack' }));
    const control = screen.getByRole('group', { name: 'Quantity of Backpack' });
    expect(within(control).getByText('1')).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Add to cart: Backpack' })).not.toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Add to cart: Ring' })).toBeInTheDocument();
  });
  it('changes the quantity and brings "Add to cart" back at zero', async () => {
    const user = userEvent.setup();
    mockFetch();
    useAppStore.setState({ cart: [{ productId: 1, quantity: 1 }] });
    render(<Catalog />);
    const control = await screen.findByRole('group', { name: 'Quantity of Backpack' });
    const decrease = within(control).getByRole('button', { name: 'Decrease quantity' });
    await user.click(within(control).getByRole('button', { name: 'Increase quantity' }));
    expect(within(control).getByText('2')).toBeInTheDocument();
    await user.click(decrease);
    expect(within(control).getByText('1')).toBeInTheDocument();
    await user.click(decrease);
    expect(screen.getByRole('button', { name: 'Add to cart: Backpack' })).toBeInTheDocument();
    expect(useAppStore.getState().cart).toEqual([]);
  });
});
